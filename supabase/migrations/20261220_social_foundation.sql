-- CreatorHub social foundation. Run once in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  full_name text,
  avatar_url text,
  bio text not null default '',
  is_private boolean not null default false,
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.follows (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  following_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  constraint follows_no_self check (follower_id <> following_id)
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  caption text not null default '',
  media_url text,
  media_type text not null default 'image' check (media_type in ('image','video')),
  created_at timestamptz not null default now()
);

create table if not exists public.post_likes (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id,user_id)
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now()
);

create table if not exists public.saved_posts (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id,user_id)
);

create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  media_url text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '24 hours')
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  kind text not null check (kind in ('follow','like','comment')),
  post_id uuid references public.posts(id) on delete cascade,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists follows_following_idx on public.follows(following_id);
create index if not exists posts_created_idx on public.posts(created_at desc);
create index if not exists posts_user_idx on public.posts(user_id,created_at desc);
create index if not exists comments_post_idx on public.comments(post_id,created_at);
create index if not exists stories_expiry_idx on public.stories(expires_at);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
declare base_name text;
begin
  base_name := coalesce(nullif(new.raw_user_meta_data->>'username',''), split_part(new.email,'@',1), 'creator');
  insert into public.profiles(id,username,full_name)
  values(new.id, left(regexp_replace(lower(base_name),'[^a-z0-9_.]','','g'),24) || '_' || substr(new.id::text,1,6),
         coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_creatorhub on auth.users;
create trigger on_auth_user_created_creatorhub after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.follows enable row level security;
alter table public.posts enable row level security;
alter table public.post_likes enable row level security;
alter table public.comments enable row level security;
alter table public.saved_posts enable row level security;
alter table public.stories enable row level security;
alter table public.notifications enable row level security;

drop policy if exists "profiles readable" on public.profiles;
create policy "profiles readable" on public.profiles for select to authenticated using (true);
drop policy if exists "users update own profile" on public.profiles;
create policy "users update own profile" on public.profiles for update to authenticated using (auth.uid()=id) with check (auth.uid()=id);
drop policy if exists "users insert own profile" on public.profiles;
create policy "users insert own profile" on public.profiles for insert to authenticated with check (auth.uid()=id);

drop policy if exists "follows readable" on public.follows;
create policy "follows readable" on public.follows for select to authenticated using (true);
drop policy if exists "follow as self" on public.follows;
create policy "follow as self" on public.follows for insert to authenticated with check (auth.uid()=follower_id and follower_id<>following_id);
drop policy if exists "unfollow as self" on public.follows;
create policy "unfollow as self" on public.follows for delete to authenticated using (auth.uid()=follower_id);

drop policy if exists "posts readable" on public.posts;
create policy "posts readable" on public.posts for select to authenticated using (true);
drop policy if exists "create own posts" on public.posts;
create policy "create own posts" on public.posts for insert to authenticated with check (auth.uid()=user_id);
drop policy if exists "edit own posts" on public.posts;
create policy "edit own posts" on public.posts for update to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
drop policy if exists "delete own posts" on public.posts;
create policy "delete own posts" on public.posts for delete to authenticated using (auth.uid()=user_id);

drop policy if exists "likes readable" on public.post_likes;
create policy "likes readable" on public.post_likes for select to authenticated using (true);
drop policy if exists "like as self" on public.post_likes;
create policy "like as self" on public.post_likes for insert to authenticated with check (auth.uid()=user_id);
drop policy if exists "unlike as self" on public.post_likes;
create policy "unlike as self" on public.post_likes for delete to authenticated using (auth.uid()=user_id);

drop policy if exists "comments readable" on public.comments;
create policy "comments readable" on public.comments for select to authenticated using (true);
drop policy if exists "comment as self" on public.comments;
create policy "comment as self" on public.comments for insert to authenticated with check (auth.uid()=user_id);
drop policy if exists "edit own comments" on public.comments;
create policy "edit own comments" on public.comments for update to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
drop policy if exists "delete own comments" on public.comments;
create policy "delete own comments" on public.comments for delete to authenticated using (auth.uid()=user_id);

drop policy if exists "saved posts private" on public.saved_posts;
create policy "saved posts private" on public.saved_posts for select to authenticated using (auth.uid()=user_id);
drop policy if exists "save as self" on public.saved_posts;
create policy "save as self" on public.saved_posts for insert to authenticated with check (auth.uid()=user_id);
drop policy if exists "unsave as self" on public.saved_posts;
create policy "unsave as self" on public.saved_posts for delete to authenticated using (auth.uid()=user_id);

drop policy if exists "stories readable while active" on public.stories;
create policy "stories readable while active" on public.stories for select to authenticated using (expires_at>now());
drop policy if exists "create own stories" on public.stories;
create policy "create own stories" on public.stories for insert to authenticated with check (auth.uid()=user_id);
drop policy if exists "delete own stories" on public.stories;
create policy "delete own stories" on public.stories for delete to authenticated using (auth.uid()=user_id);

drop policy if exists "notifications private" on public.notifications;
create policy "notifications private" on public.notifications for select to authenticated using (auth.uid()=user_id);
drop policy if exists "mark own notifications read" on public.notifications;
create policy "mark own notifications read" on public.notifications for update to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);

grant select,insert,update,delete on public.profiles,public.follows,public.posts,public.post_likes,public.comments,public.saved_posts,public.stories,public.notifications to authenticated;
