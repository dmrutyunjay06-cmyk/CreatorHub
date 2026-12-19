-- CreatorHub media storage and engagement notifications
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('creatorhub-media','creatorhub-media',true,104857600,array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm'])
on conflict (id) do nothing;

drop policy if exists "CreatorHub media is public" on storage.objects;
create policy "CreatorHub media is public" on storage.objects for select using (bucket_id='creatorhub-media');
drop policy if exists "Users upload own CreatorHub media" on storage.objects;
create policy "Users upload own CreatorHub media" on storage.objects for insert to authenticated with check (bucket_id='creatorhub-media' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Users update own CreatorHub media" on storage.objects;
create policy "Users update own CreatorHub media" on storage.objects for update to authenticated using (bucket_id='creatorhub-media' and (storage.foldername(name))[1]=auth.uid()::text) with check (bucket_id='creatorhub-media' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Users delete own CreatorHub media" on storage.objects;
create policy "Users delete own CreatorHub media" on storage.objects for delete to authenticated using (bucket_id='creatorhub-media' and (storage.foldername(name))[1]=auth.uid()::text);

create or replace function public.creatorhub_notify_follow()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 if new.follower_id<>new.following_id then
  insert into public.notifications(user_id,actor_id,kind) values(new.following_id,new.follower_id,'follow');
 end if;
 return new;
end; $$;
drop trigger if exists creatorhub_follow_notification on public.follows;
create trigger creatorhub_follow_notification after insert on public.follows for each row execute procedure public.creatorhub_notify_follow();

create or replace function public.creatorhub_notify_like()
returns trigger language plpgsql security definer set search_path=public as $$
declare owner_id uuid;
begin
 select user_id into owner_id from public.posts where id=new.post_id;
 if owner_id is not null and owner_id<>new.user_id then
  insert into public.notifications(user_id,actor_id,kind,post_id) values(owner_id,new.user_id,'like',new.post_id);
 end if;
 return new;
end; $$;
drop trigger if exists creatorhub_like_notification on public.post_likes;
create trigger creatorhub_like_notification after insert on public.post_likes for each row execute procedure public.creatorhub_notify_like();

create or replace function public.creatorhub_notify_comment()
returns trigger language plpgsql security definer set search_path=public as $$
declare owner_id uuid;
begin
 select user_id into owner_id from public.posts where id=new.post_id;
 if owner_id is not null and owner_id<>new.user_id then
  insert into public.notifications(user_id,actor_id,kind,post_id) values(owner_id,new.user_id,'comment',new.post_id);
 end if;
 return new;
end; $$;
drop trigger if exists creatorhub_comment_notification on public.comments;
create trigger creatorhub_comment_notification after insert on public.comments for each row execute procedure public.creatorhub_notify_comment();
