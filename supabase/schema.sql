-- ProtoShare PostgreSQL / Supabase Schema
-- Includes all 18 required tables, foreign keys, indexes, and Row Level Security (RLS) policies.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  college TEXT,
  department TEXT,
  year_of_study TEXT,
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'faculty', 'group_admin', 'institution', 'admin')),
  bio TEXT,
  avatar_url TEXT,
  verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. INSTITUTIONS
CREATE TABLE IF NOT EXISTS institutions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT,
  facilities TEXT[] DEFAULT '{}',
  partnership_requirements TEXT,
  verified BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. INSTITUTION MEMBERS
CREATE TABLE IF NOT EXISTS institution_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  institution_id UUID NOT NULL REFERENCES institutions(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'representative',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(institution_id, user_id)
);

-- 4. STUDENT GROUPS
CREATE TABLE IF NOT EXISTS student_groups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  college TEXT NOT NULL,
  institution_id UUID REFERENCES institutions(id) ON DELETE SET NULL,
  description TEXT,
  domain TEXT NOT NULL,
  member_count INT DEFAULT 1,
  expertise TEXT[] DEFAULT '{}',
  workshop_topics TEXT[] DEFAULT '{}',
  contact_person TEXT,
  previous_workshops INT DEFAULT 0,
  verified BOOLEAN DEFAULT FALSE,
  admin_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. GROUP MEMBERS
CREATE TABLE IF NOT EXISTS group_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  group_id UUID NOT NULL REFERENCES student_groups(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member' CHECK (role IN ('admin', 'moderator', 'member')),
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(group_id, user_id)
);

-- 6. EQUIPMENT
CREATE TABLE IF NOT EXISTS equipment (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  condition TEXT NOT NULL,
  owner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  owner_name TEXT NOT NULL,
  institution TEXT NOT NULL,
  group_id UUID REFERENCES student_groups(id) ON DELETE SET NULL,
  quantity INT NOT NULL DEFAULT 1 CHECK (quantity >= 0),
  available_quantity INT NOT NULL DEFAULT 1 CHECK (available_quantity >= 0),
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'unavailable')),
  borrowing_duration TEXT DEFAULT '14 days',
  rental_amount NUMERIC(10, 2) DEFAULT 0,
  deposit NUMERIC(10, 2) DEFAULT 0,
  pickup_location TEXT NOT NULL,
  pincode TEXT,
  weight_kg NUMERIC(5, 2) DEFAULT 1.0,
  pan_india_delivery BOOLEAN DEFAULT TRUE,
  instructions TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. EQUIPMENT IMAGES
CREATE TABLE IF NOT EXISTS equipment_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  equipment_id UUID NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. BORROWING REQUESTS
CREATE TABLE IF NOT EXISTS borrowing_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  equipment_id UUID NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
  borrower_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'active', 'returned', 'cancelled')),
  borrowing_period TEXT NOT NULL,
  reason TEXT NOT NULL,
  quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
  delivery_method TEXT DEFAULT 'pickup' CHECK (delivery_method IN ('pickup', 'india_post')),
  delivery_pincode TEXT,
  delivery_address TEXT,
  delivery_fee NUMERIC(10, 2) DEFAULT 0,
  estimated_delivery_days TEXT,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  damage_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. EXCHANGES
CREATE TABLE IF NOT EXISTS exchanges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  borrowing_request_id UUID UNIQUE REFERENCES borrowing_requests(id) ON DELETE CASCADE,
  equipment_id UUID NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
  borrower_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  pickup_confirmed_at TIMESTAMPTZ,
  return_confirmed_at TIMESTAMPTZ,
  deposit_status TEXT DEFAULT 'held' CHECK (deposit_status IN ('none', 'held', 'refunded', 'forfeited')),
  condition_on_return TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'disputed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. CAMPUS PARTNERSHIPS
CREATE TABLE IF NOT EXISTS campus_partnerships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  institution_id UUID REFERENCES institutions(id) ON DELETE SET NULL,
  institution_name TEXT NOT NULL,
  institution_type TEXT,
  location TEXT,
  title TEXT NOT NULL,
  topic TEXT NOT NULL,
  required_equipment TEXT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  expected_participants INT NOT NULL DEFAULT 20,
  preferred_date DATE,
  duration TEXT,
  budget NUMERIC(10, 2) DEFAULT 0,
  venue TEXT,
  model TEXT NOT NULL DEFAULT 'workshop-exchange' CHECK (model IN ('normal', 'workshop-exchange', 'community', 'win-refund')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'completed', 'cancelled')),
  additional_requirements TEXT,
  created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. PARTNERSHIP APPLICATIONS
CREATE TABLE IF NOT EXISTS partnership_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  partnership_id UUID NOT NULL REFERENCES campus_partnerships(id) ON DELETE CASCADE,
  group_id UUID REFERENCES student_groups(id) ON DELETE SET NULL,
  group_name TEXT NOT NULL,
  applicant_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  offered_equipment TEXT NOT NULL,
  offered_quantity INT NOT NULL DEFAULT 1,
  workshop_proposal TEXT NOT NULL,
  proposed_fee NUMERIC(10, 2) DEFAULT 0,
  agreed_terms TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. WORKSHOPS
CREATE TABLE IF NOT EXISTS workshops (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  institution_id UUID REFERENCES institutions(id) ON DELETE SET NULL,
  institution_name TEXT NOT NULL,
  group_id UUID REFERENCES student_groups(id) ON DELETE SET NULL,
  group_name TEXT NOT NULL,
  partnership_id UUID REFERENCES campus_partnerships(id) ON DELETE SET NULL,
  date DATE NOT NULL,
  venue TEXT NOT NULL,
  duration TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'proposed' CHECK (status IN ('proposed', 'approved', 'scheduled', 'ongoing', 'completed', 'cancelled')),
  equipment_checklist JSONB DEFAULT '[]',
  schedule JSONB DEFAULT '[]',
  max_participants INT DEFAULT 40,
  completion_confirmed_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. WORKSHOP PARTICIPANTS
CREATE TABLE IF NOT EXISTS workshop_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  workshop_id UUID NOT NULL REFERENCES workshops(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  attended BOOLEAN DEFAULT FALSE,
  registered_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(workshop_id, user_id)
);

-- 14. REVIEWS
CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reviewer_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  reviewee_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('equipment', 'workshop', 'partnership')),
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 15. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  link TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. CONVERSATIONS
CREATE TABLE IF NOT EXISTS conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  participant_one UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  participant_two UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  context_type TEXT,
  context_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 17. MESSAGES
CREATE TABLE IF NOT EXISTS messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. REPORTS
CREATE TABLE IF NOT EXISTS reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reporter_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('equipment', 'user', 'group', 'exchange', 'workshop')),
  target_id UUID NOT NULL,
  reason TEXT NOT NULL,
  status TEXT DEFAULT 'open' CHECK (status IN ('open', 'investigating', 'resolved', 'dismissed')),
  resolution_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_equipment_category ON equipment(category);
CREATE INDEX IF NOT EXISTS idx_equipment_institution ON equipment(institution);
CREATE INDEX IF NOT EXISTS idx_equipment_owner ON equipment(owner_id);
CREATE INDEX IF NOT EXISTS idx_borrowing_borrower ON borrowing_requests(borrower_id);
CREATE INDEX IF NOT EXISTS idx_borrowing_owner ON borrowing_requests(owner_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, read);
CREATE INDEX IF NOT EXISTS idx_partnerships_status ON campus_partnerships(status);
CREATE INDEX IF NOT EXISTS idx_workshops_status ON workshops(status);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE institutions ENABLE ROW LEVEL SECURITY;
ALTER TABLE institution_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipment_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE borrowing_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE exchanges ENABLE ROW LEVEL SECURITY;
ALTER TABLE campus_partnerships ENABLE ROW LEVEL SECURITY;
ALTER TABLE partnership_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE workshops ENABLE ROW LEVEL SECURITY;
ALTER TABLE workshop_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

-- Basic RLS Policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Institutions viewable by everyone" ON institutions FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create institutions" ON institutions FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Creators or admins can update institutions" ON institutions FOR UPDATE USING (auth.uid() = created_by);

CREATE POLICY "Groups viewable by everyone" ON student_groups FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create groups" ON student_groups FOR INSERT WITH CHECK (auth.uid() = admin_id);
CREATE POLICY "Group admins can update their group" ON student_groups FOR UPDATE USING (auth.uid() = admin_id);

CREATE POLICY "Equipment viewable by everyone" ON equipment FOR SELECT USING (true);
CREATE POLICY "Owners can insert equipment" ON equipment FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Owners can update equipment" ON equipment FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Owners can delete equipment" ON equipment FOR DELETE USING (auth.uid() = owner_id);

CREATE POLICY "Borrowing requests viewable by parties" ON borrowing_requests FOR SELECT USING (auth.uid() = borrower_id OR auth.uid() = owner_id);
CREATE POLICY "Borrowers can create requests" ON borrowing_requests FOR INSERT WITH CHECK (auth.uid() = borrower_id);
CREATE POLICY "Parties can update requests" ON borrowing_requests FOR UPDATE USING (auth.uid() = borrower_id OR auth.uid() = owner_id);

CREATE POLICY "Partnerships viewable by everyone" ON campus_partnerships FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create partnerships" ON campus_partnerships FOR INSERT WITH CHECK (auth.uid() = created_by);
CREATE POLICY "Creators can update partnerships" ON campus_partnerships FOR UPDATE USING (auth.uid() = created_by);

CREATE POLICY "Workshops viewable by everyone" ON workshops FOR SELECT USING (true);
CREATE POLICY "Notifications viewable by owner" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Notifications updatable by owner" ON notifications FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Reviews viewable by everyone" ON reviews FOR SELECT USING (true);
CREATE POLICY "Users can create reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

CREATE POLICY "Messages viewable by conversation participants" ON messages FOR SELECT USING (
  EXISTS (SELECT 1 FROM conversations c WHERE c.id = conversation_id AND (c.participant_one = auth.uid() OR c.participant_two = auth.uid()))
);
CREATE POLICY "Participants can send messages" ON messages FOR INSERT WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Reports insertable by authenticated" ON reports FOR INSERT WITH CHECK (auth.uid() = reporter_id);
