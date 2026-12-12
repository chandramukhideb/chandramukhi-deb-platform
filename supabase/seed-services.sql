-- Run AFTER schema.sql. Titles come from your business module. No prices, deliverables or turnaround are filled in:
-- add them in the admin dashboard (services tab). Until a price is set, visitors see 'Price on request'.
insert into services (slug, grp, title, summary, sort_order) values
('bengali-content-writing','studio','{"en": "Bengali content writing and localization", "bn": "বাংলা কনটেন্ট লেখা ও স্থানীয়করণ", "hi": "बंगाली कंटेंट लेखन और स्थानीयकरण"}'::jsonb,'{}'::jsonb,10),
('social-media-content','studio','{"en": "Social media content creation", "bn": "সোশ্যাল মিডিয়া কনটেন্ট তৈরি", "hi": "सोशल मीडिया कंटेंट निर्माण"}'::jsonb,'{}'::jsonb,20),
('youtube-scripts-seo','studio','{"en": "YouTube scripts and SEO", "bn": "ইউটিউব স্ক্রিপ্ট ও এসইও", "hi": "यूट्यूब स्क्रिप्ट और एसईओ"}'::jsonb,'{}'::jsonb,30),
('ai-promo-video','studio','{"en": "AI-assisted promotional video production", "bn": "এআই-সহায়ক প্রচার ভিডিও নির্মাণ", "hi": "एआई-सहायित प्रचार वीडियो निर्माण"}'::jsonb,'{}'::jsonb,40),
('ugc-video','studio','{"en": "UGC video production", "bn": "ইউজিসি ভিডিও নির্মাণ", "hi": "यूजीसी वीडियो निर्माण"}'::jsonb,'{}'::jsonb,50),
('voiceover-narration','studio','{"en": "Voiceovers and narration", "bn": "ভয়েসওভার ও বর্ণনা", "hi": "वॉइसओवर और नैरेशन"}'::jsonb,'{}'::jsonb,60),
('ebook-design','studio','{"en": "E-book and digital publication design", "bn": "ই-বুক ও ডিজিটাল প্রকাশনা ডিজাইন", "hi": "ई-बुक और डिजिटल प्रकाशन डिज़ाइन"}'::jsonb,'{}'::jsonb,70),
('creative-campaigns','studio','{"en": "Creative social media campaigns", "bn": "সৃজনশীল সোশ্যাল মিডিয়া ক্যাম্পেইন", "hi": "रचनात्मक सोशल मीडिया अभियान"}'::jsonb,'{}'::jsonb,80),
('devotional-music','creative','{"en": "Devotional music and bhajans", "bn": "ভজন ও সংগীত", "hi": "भजन और संगीत"}'::jsonb,'{"en": "Collaboration on devotional music projects.", "bn": "ভক্তিমূলক সংগীত প্রকল্পে সহযোগিতা।", "hi": "भक्ति संगीत परियोजनाओं में सहयोग।"}'::jsonb,110),
('creative-video-vfx','creative','{"en": "Creative video and AI/VFX production", "bn": "সৃজনশীল ভিডিও ও এআই/ভিএফএক্স", "hi": "रचनात्मक वीडियो और एआई/वीएफएक्स"}'::jsonb,'{"en": "Concepts and production for devotional and cultural videos.", "bn": "ভক্তিমূলক ও সাংস্কৃতিক ভিডিওর ধারণা ও নির্মাণ।", "hi": "भक्ति और सांस्कृतिक वीडियो की अवधारणा और निर्माण।"}'::jsonb,120),
('saree-styling','creative','{"en": "Saree and traditional styling guidance", "bn": "শাড়ি ও ঐতিহ্যবাহী সাজ", "hi": "साड़ी और पारंपरिक श्रृंगार"}'::jsonb,'{"en": "Guidance on saree draping and traditional styling.", "bn": "শাড়ি পরা ও ঐতিহ্যবাহী সাজ নিয়ে পরামর্শ।", "hi": "साड़ी पहनने और पारंपरिक श्रृंगार पर सुझाव।"}'::jsonb,130),
('talks-collaborations','creative','{"en": "Talks and cultural collaborations", "bn": "আলোচনা ও সহযোগিতা", "hi": "चर्चा और सहयोग"}'::jsonb,'{"en": "Conversations and joint projects on spirituality, culture and self-expression.", "bn": "আধ্যাত্মিকতা, সংস্কৃতি ও আত্ম-প্রকাশ নিয়ে আলাপ ও যৌথ প্রকল্প।", "hi": "अध्यात्म, संस्कृति और आत्म-अभिव्यक्ति पर संवाद और साझा परियोजनाएँ।"}'::jsonb,140)
on conflict (slug) do nothing;
