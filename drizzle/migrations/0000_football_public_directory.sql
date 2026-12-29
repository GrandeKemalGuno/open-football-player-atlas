CREATE TABLE public.leagues (id integer PRIMARY KEY, name text NOT NULL, season integer NOT NULL DEFAULT 9);
CREATE TABLE public.clubs (id integer PRIMARY KEY, name text NOT NULL, short_name text NOT NULL, league_id integer NOT NULL REFERENCES public.leagues(id), played integer NOT NULL DEFAULT 0, won integer NOT NULL DEFAULT 0, drawn integer NOT NULL DEFAULT 0, lost integer NOT NULL DEFAULT 0, goals_for integer NOT NULL DEFAULT 0, goals_against integer NOT NULL DEFAULT 0, points integer NOT NULL DEFAULT 0);
CREATE TABLE public.players (id integer PRIMARY KEY, username text NOT NULL, age integer NOT NULL DEFAULT 20, rank text NOT NULL DEFAULT 'C', club_id integer REFERENCES public.clubs(id), position text NOT NULL DEFAULT 'ST', nationality text NOT NULL DEFAULT 'TR', matches integer NOT NULL DEFAULT 0, goals integer NOT NULL DEFAULT 0, assists integer NOT NULL DEFAULT 0, rating numeric(3,1), value integer NOT NULL DEFAULT 0, verified boolean NOT NULL DEFAULT false, avatar integer NOT NULL DEFAULT 0);
CREATE TABLE public.matches (id integer PRIMARY KEY, home_club_id integer NOT NULL REFERENCES public.clubs(id), away_club_id integer NOT NULL REFERENCES public.clubs(id), league_id integer NOT NULL REFERENCES public.leagues(id), starts_at timestamptz NOT NULL, status text NOT NULL DEFAULT 'upcoming', home_score integer, away_score integer);
CREATE TABLE public.match_events (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), match_id integer NOT NULL REFERENCES public.matches(id), player_id integer REFERENCES public.players(id), minute integer NOT NULL, event_type text NOT NULL);
CREATE TABLE public.news (id integer PRIMARY KEY, title text NOT NULL, summary text NOT NULL, category text NOT NULL DEFAULT 'Haber', published_at timestamptz NOT NULL DEFAULT now());
GRANT SELECT ON public.leagues, public.clubs, public.players, public.matches, public.match_events, public.news TO anon, authenticated;
GRANT ALL ON public.leagues, public.clubs, public.players, public.matches, public.match_events, public.news TO service_role;
ALTER TABLE public.leagues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clubs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.players ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.match_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read leagues" ON public.leagues FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read clubs" ON public.clubs FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read players" ON public.players FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read matches" ON public.matches FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read match_events" ON public.match_events FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read news" ON public.news FOR SELECT TO anon, authenticated USING (true);
CREATE INDEX clubs_league_id_idx ON public.clubs(league_id);
CREATE INDEX players_club_id_idx ON public.players(club_id);
CREATE INDEX players_rank_idx ON public.players(rank);
CREATE INDEX players_nationality_idx ON public.players(nationality);
CREATE INDEX players_position_idx ON public.players(position);
CREATE INDEX matches_home_club_id_idx ON public.matches(home_club_id);
CREATE INDEX matches_away_club_id_idx ON public.matches(away_club_id);
CREATE INDEX matches_league_id_idx ON public.matches(league_id);
CREATE INDEX match_events_match_id_idx ON public.match_events(match_id);
CREATE INDEX match_events_player_id_idx ON public.match_events(player_id);
INSERT INTO public.leagues (id,name) VALUES (1,'Division A'),(2,'Division B');
INSERT INTO public.clubs (id,name,short_name,league_id,played,won,drawn,lost,goals_for,goals_against,points) VALUES
(1,'Red Wolves','RW',1,12,10,1,1,32,8,31),
(2,'Istanbul United','IU',1,12,9,1,2,30,10,28),
(3,'Black Eagles','BE',1,12,8,1,3,28,12,25),
(4,'Nova FC','NF',1,12,7,1,4,26,14,22),
(5,'Royal Phoenix','RP',1,12,6,1,5,24,16,19),
(6,'Anatolia SK','AS',1,12,5,1,6,22,18,16),
(7,'Inter Legends','IL',1,12,4,1,7,20,20,13),
(8,'Shadow City','SC',1,12,3,1,8,18,22,10),
(9,'Atlas FC','AF',2,12,10,1,1,32,8,31),
(10,'Crimson Rovers','CR',2,12,9,1,2,30,10,28),
(11,'Blue Vortex','BV',2,12,8,1,3,28,12,25),
(12,'Golden Lions','GL',2,12,7,1,4,26,14,22),
(13,'Storm United','SU',2,12,6,1,5,24,16,19),
(14,'Eclipse FC','EF',2,12,5,1,6,22,18,16),
(15,'North Stars','NS',2,12,4,1,7,20,20,13),
(16,'Venom SC','VS',2,12,3,1,8,18,22,10);
INSERT INTO public.players (id,username,age,rank,club_id,position,nationality,matches,goals,assists,rating,value,verified,avatar) VALUES
(1,'xVelox',18,'X',1,'ST','TR',12,18,10,8.9,1400000,false,0),
(2,'Nexor',19,'X',2,'CM','TR',11,18,10,8.8,1367000,true,1),
(3,'ArdaX',20,'X',3,'RW','GB',10,17,10,8.8,1334000,true,2),
(4,'Vortex',21,'X',4,'CB','DE',9,17,10,8.7,1301000,true,3),
(5,'DarkKnight',22,'S',5,'LW','TR',12,16,9,8.6,1268000,true,4),
(6,'Kaaninho',23,'S',6,'GK','BR',11,0,9,8.6,1235000,false,5),
(7,'Raven',24,'S',7,'CDM','FR',10,15,9,8.5,1202000,true,6),
(8,'Zero',25,'S',8,'RB','NL',9,15,9,8.4,1169000,true,7),
(9,'Mavi',26,'S',9,'ST','TR',12,14,8,8.4,1136000,true,0),
(10,'Lunatic',27,'S',10,'CM','TR',11,14,8,8.3,1103000,true,1),
(11,'Blaze',18,'A',11,'RW','GB',10,13,8,8.2,1070000,false,2),
(12,'Ghost',19,'A',12,'CB','DE',9,13,8,8.2,1037000,true,3),
(13,'Ace',20,'A',13,'LW','TR',12,12,7,8.1,1004000,true,4),
(14,'Emirinho',21,'A',14,'GK','BR',11,0,7,8.1,971000,true,5),
(15,'Kryo',22,'A',15,'CDM','FR',10,11,7,8.0,938000,true,6),
(16,'Frost',23,'A',16,'RB','NL',9,11,7,7.9,905000,false,7),
(17,'Shadow',24,'A',1,'ST','TR',12,10,6,7.9,872000,true,0),
(18,'Nox',25,'A',2,'CM','TR',11,10,6,7.8,839000,true,1),
(19,'Phoenix',26,'B',3,'RW','GB',10,9,6,7.7,806000,true,2),
(20,'Storm',27,'B',4,'CB','DE',9,9,6,7.7,773000,true,3),
(21,'Enzo',18,'B',5,'LW','TR',12,8,5,7.6,740000,false,4),
(22,'Rex',19,'B',6,'GK','BR',11,0,5,7.5,707000,true,5),
(23,'Cobra',20,'B',7,'CDM','FR',10,7,5,7.5,674000,true,6),
(24,'Loki',21,'B',8,'RB','NL',9,7,5,7.4,641000,true,7),
(25,'Nova',22,'C',9,'ST','TR',12,6,4,7.3,608000,true,0),
(26,'Sparky',23,'C',10,'CM','TR',11,6,4,7.3,575000,false,1),
(27,'Atlas',24,'C',11,'RW','GB',10,5,4,7.2,542000,true,2),
(28,'Inferno',25,'C',12,'CB','DE',9,5,4,7.1,509000,true,3),
(29,'Sage',26,'D',13,'LW','TR',12,4,3,7.1,476000,true,4),
(30,'Pixel',27,'D',14,'GK','BR',11,0,3,7.0,443000,true,5),
(31,'Onyx',18,'E',15,'CDM','FR',10,3,3,7.0,410000,false,6),
(32,'Raze',19,'E',16,'RB','NL',9,3,3,6.9,377000,true,7),
(33,'Cosmo',20,'E',1,'ST','TR',12,2,2,6.8,344000,true,0),
(34,'Echo',21,'E',2,'CM','TR',11,2,2,6.8,311000,true,1),
(35,'Volt',22,'E',3,'RW','GB',10,1,2,6.7,278000,true,2),
(36,'Zeno',23,'E',4,'CB','DE',9,1,2,6.6,245000,false,3),
(37,'Rune',24,'E',5,'LW','TR',0,0,1,NULL,212000,true,4),
(38,'Flare',25,'E',6,'GK','BR',0,0,1,NULL,179000,true,5),
(39,'Lyra',26,'E',7,'CDM','FR',0,0,1,NULL,146000,true,6),
(40,'Axel',27,'E',8,'RB','NL',0,0,1,NULL,113000,true,7);
INSERT INTO public.matches (id,home_club_id,away_club_id,league_id,starts_at,status,home_score,away_score) VALUES (1,1,2,1,'2027-01-02T18:00:00Z','upcoming',NULL,NULL),(2,3,4,1,'2027-01-02T20:00:00Z','upcoming',NULL,NULL),(3,9,10,2,'2027-01-03T18:00:00Z','upcoming',NULL,NULL),(4,1,3,1,'2026-12-28T18:00:00Z','finished',3,1),(5,2,4,1,'2026-12-27T19:00:00Z','finished',2,2),(6,11,12,2,'2026-12-28T20:00:00Z','finished',1,0);
INSERT INTO public.news (id,title,summary,category) VALUES (1,'Yeni sezon. Yeni efsaneler.','Sezon 9 başladı. Sahada iz bırakmaya, zirveye adını yazdırmaya hazır mısın?','SEZON 9'),(2,'Transfer dönemi açıldı','Yeni kadrolar, yeni hedefler. Kulüpler yeni sezon için son hazırlıklarını yapıyor.','TRANSFER'),(3,'Haftanın yıldızları belli oldu','Sahanın en iyi performanslarını ve haftanın öne çıkan oyuncularını keşfet.','LİG');
