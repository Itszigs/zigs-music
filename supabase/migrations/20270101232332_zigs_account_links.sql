create table public.zigs_links (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  post_id text not null check (post_id ~ '^[0-9]{10,24}$'),
  post_url text not null check (length(post_url) <= 256 and post_url ~ '^https://www[.]tiktok[.]com/(@[A-Za-z0-9._]{1,48}/)?(video|photo|share/video|player/v1|v)/[0-9]{10,24}([.]html)?$'),
  title text not null check (char_length(title) between 1 and 100),
  liked boolean not null default false,
  added bigint not null check (added between 0 and 9007199254740991),
  primary key(user_id,post_id)
);
alter table public.zigs_links enable row level security;
revoke all on public.zigs_links from public, anon, authenticated;
grant select,insert,update,delete on public.zigs_links to authenticated;
create policy "Own Zigs links only" on public.zigs_links
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
