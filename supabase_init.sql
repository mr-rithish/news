create table if not exists users (
  id serial primary key,
  username text unique not null,
  password text not null,
  role text default 'admin'
);

create table if not exists articles (
  id serial primary key,
  title text not null,
  content text not null,
  excerpt text,
  category text,
  image_url text,
  author text,
  is_featured boolean default false,
  is_breaking boolean default false,
  views integer default 0,
  twitter_embed text,
  youtube_url text,
  published_date timestamptz default now(),
  created_date timestamptz default now()
);

-- Add missing columns if they don't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'articles' AND column_name = 'excerpt') THEN
        ALTER TABLE articles ADD COLUMN excerpt text;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'articles' AND column_name = 'author') THEN
        ALTER TABLE articles ADD COLUMN author text;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'articles' AND column_name = 'is_featured') THEN
        ALTER TABLE articles ADD COLUMN is_featured boolean default false;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'articles' AND column_name = 'is_breaking') THEN
        ALTER TABLE articles ADD COLUMN is_breaking boolean default false;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'articles' AND column_name = 'views') THEN
        ALTER TABLE articles ADD COLUMN views integer default 0;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'articles' AND column_name = 'twitter_embed') THEN
        ALTER TABLE articles ADD COLUMN twitter_embed text;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'articles' AND column_name = 'youtube_url') THEN
        ALTER TABLE articles ADD COLUMN youtube_url text;
    END IF;
    
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'articles' AND column_name = 'created_date') THEN
        ALTER TABLE articles ADD COLUMN created_date timestamptz default now();
    END IF;
END $$;

insert into users (username, password, role)
values ('mohan', 'kismis007', 'admin')
on conflict (username) do nothing;
