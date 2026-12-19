create table tagaulat (
  user_id uuid primary key references auth.users on delete cascade
);

create table presyo (
  id bigint generated always as identity primary key,
  produkto text not null check (char_length(produkto) between 2 and 60),
  uri text not null check (uri in ('Palay at bigas','Gulay','Prutas','Iba pa')),
  presyo numeric(10,2) not null check (presyo > 0),
  lugar text not null check (char_length(lugar) between 2 and 80),
  petsa timestamptz not null default now(),
  user_id uuid not null default auth.uid() references auth.users
);

alter table tagaulat enable row level security;
alter table presyo enable row level security;

create policy "sariling tala" on tagaulat for select to authenticated
  using (user_id = auth.uid());

create policy "basa ng lahat" on presyo for select using (true);

create policy "dagdag ng tagaulat" on presyo for insert to authenticated
  with check (user_id = auth.uid() and petsa <= now() + interval '5 minutes'
    and exists (select 1 from tagaulat t where t.user_id = auth.uid()));

create policy "bura ng sariling ulat" on presyo for delete to authenticated
  using (user_id = auth.uid());

grant select on presyo to anon, authenticated;
grant insert, delete on presyo to authenticated;
grant select on tagaulat to authenticated;