(() => {
  const rows = [
    ['ฟาร์มดี — ระบบจัดการฟาร์มปลา','Farm Dee — Fish Farm Management','ফার্ম ডি — মাছের খামার ব্যবস্থাপনা'],
    ['ฟาร์มดี','Farm Dee','ফার্ম ডি'],['เมนูหลัก','Main menu','প্রধান মেনু'],['ภาพรวม','Overview','সারসংক্ষেপ'],['บันทึกการเลี้ยง','Farm records','খামারের রেকর্ড'],
    ['ระหว่างการเลี้ยง','During grow-out','চাষ চলাকালীন'],['หลังจับปลา · ผลการเลี้ยง','Harvest & production results','আহরণ ও উৎপাদনের ফলাফল'],['หัวข้อข้อมูล','Data sections','তথ্যের বিভাগ'],
    ['ด้านลูกปลา','Fingerlings','পোনা'],['ด้านอาหาร','Feed','খাদ্য'],['ด้านคุณภาพน้ำ','Water quality','পানির গুণমান'],['การจัดการการเลี้ยง','Farm management','চাষ ব্যবস্থাপনা'],
    ['ด้านขนส่ง','Transport','পরিবহন'],['การจับปลาเนื้อ','Harvest','মাছ আহরণ'],['การเงินและสินเชื่อ','Finance & credit','অর্থায়ন ও ঋণ'],
    ['ฟาร์มบ้านสวน','Baan Suan Farm','বান সুয়ান খামার'],['อำเภอเมือง · เชียงใหม่','Mueang District · Chiang Mai','মুয়াং জেলা · চিয়াং মাই'],['ผู้ดูแลฟาร์ม','Farm administrator','খামার প্রশাসক'],
    ['สวัสดีครับ','Hello','শুভেচ্ছা'],['นี่คือภาพรวมฟาร์มของคุณในวันนี้','Here is your farm overview for today','আজকের খামারের সারসংক্ষেপ'],['เพิ่มบ่อปลา','Add pond','পুকুর যোগ করুন'],['บ่อปลาทั้งหมด','Total ponds','মোট পুকুর'],['บ่อ','ponds','পুকুর'],['พร้อมเลี้ยง','Active','চলমান'],['พักบ่อ','Resting','বিশ্রামে'],['จำนวนปลาโดยประมาณ','Estimated fish count','আনুমানিক মাছের সংখ্যা'],['ตัว','fish','টি মাছ'],['เพิ่มขึ้น','Increase','বৃদ্ধি'],['จากเดือนก่อน','from last month','গত মাসের তুলনায়'],['อาหารคงเหลือ','Feed remaining','অবশিষ্ট খাদ্য'],['กก.','kg','কেজি'],['รายการใกล้หมด','items running low','কমে আসছে এমন পণ্য'],['ควรสั่งเพิ่ม','restock recommended','পুনরায় অর্ডার করুন'],['ผลผลิตเดือนนี้','Production this month','এই মাসের উৎপাদন'],['เทียบเดือนก่อน','vs. last month','গত মাসের তুলনায়'],
    ['หัวข้อบันทึกข้อมูลฟาร์ม','Farm record sections','খামার রেকর্ডের বিভাগ'],['บันทึกตามขั้นตอนการเลี้ยง พร้อมติดตามสิ่งผิดปกติและผลการแก้ไข','Record each stage of production and track issues and corrective actions','চাষের প্রতিটি ধাপ নথিভুক্ত করুন এবং সমস্যা ও সংশোধনী পদক্ষেপ অনুসরণ করুন'],['บันทึกบนอุปกรณ์ได้แม้ออฟไลน์','Records are available offline on this device','এই ডিভাইসে অফলাইনেও রেকর্ড করা যাবে'],['ประวัติบันทึก','Record history','রেকর্ডের ইতিহাস'],['ประวัติทุกหัวข้อ','All record history','সব রেকর্ডের ইতিহাস'],['ปิดประวัติ','Close history','ইতিহাস বন্ধ করুন'],['บันทึกแล้ว','Saved','সংরক্ষিত'],['รายการ','Records','রেকর্ড'],['บันทึก','Save record','রেকর্ড সংরক্ষণ'],['+ บันทึก','+ Add record','+ রেকর্ড যোগ করুন'],['ดาวน์โหลด CSV','Download CSV','CSV ডাউনলোড'],['บันทึกในเบราว์เซอร์เครื่องนี้','Saved in this browser','এই ব্রাউজারে সংরক্ষিত'],
    ['เตรียมบ่อ','Pond preparation','পুকুর প্রস্তুতি'],['ปล่อยลูกปลา','Stock fingerlings','পোনা মজুদ'],['คุณภาพน้ำ','Water quality','পানির গুণমান'],['การให้อาหาร','Feeding','খাদ্য প্রদান'],['การเติบโต','Growth','বৃদ্ধি'],['สุขภาพปลา','Fish health','মাছের স্বাস্থ্য'],['Biomass และการจับ','Biomass & harvest','বায়োমাস ও আহরণ'],['ผลการดำเนินงาน','Production performance','উৎপাদন কার্যকারিতা'],['ตรวจสอบและติดตามแก้ไข','Review & follow-up','পর্যালোচনা ও অনুসরণ'],['บันทึกการตาย การชั่งตัวอย่าง สุขภาพ และการดำเนินงาน','Record mortality, sample weights, health and farm actions','মৃত্যু, নমুনা ওজন, স্বাস্থ্য এবং খামারের কার্যক্রম নথিভুক্ত করুন'],
    ['STD ปลานิล · ชุดตั้งต้น','Tilapia standards · baseline','তেলাপিয়ার মান · প্রাথমিক ভিত্তি'],['ใช้เป็นเกณฑ์เปรียบเทียบผลการเลี้ยง จนกว่าจะมีคำสั่งปรับปรุง','Use these benchmarks until updated','পরিবর্তন না হওয়া পর্যন্ত এই মানদণ্ড ব্যবহার করুন'],['ค่ากำหนดโดยผู้ดูแลฟาร์ม','Set by the farm administrator','খামার প্রশাসক নির্ধারিত'],['ADG เป้าหมาย','Target ADG','লক্ষ্য ADG'],['FCR เป้าหมาย','Target FCR','লক্ষ্য FCR'],['อัตรารอด','Survival rate','বেঁচে থাকার হার'],['ระยะเวลาเลี้ยง','Culture period','চাষের সময়কাল'],['วัน','days','দিন'],['น้ำหนักเป้าหมาย','Target weight','লক্ষ্য ওজন'],['กรัม/ตัว/วัน','g/fish/day','গ্রাম/মাছ/দিন'],['กรัม/ตัว','g/fish','গ্রাম/মাছ'],['ต้นทุนปลาเนื้อไม่มีค่า STD คงที่ ให้ดูต้นทุนจริงต่อรอบ พร้อมแยกต้นทุนอาหารและลูกปลา แล้วเปรียบเทียบกับรายได้ กำไร และ ROI','Grow-out cost has no fixed standard. Review actual costs by cycle, separate feed and fingerling costs, then compare revenue, profit and ROI.','বাজারজাত মাছ উৎপাদনের খরচের নির্দিষ্ট মান নেই। প্রতি চক্রের প্রকৃত খরচ দেখুন, খাদ্য ও পোনার খরচ আলাদা করুন এবং আয়, লাভ ও ROI-এর সঙ্গে তুলনা করুন।'],
    ['รหัสบ่อ (Pond ID) *','Pond ID *','পুকুর আইডি *'],['ตั้งรหัสที่ไม่ซ้ำกัน 1 รหัสต่อ 1 บ่อ','Use one unique ID for each pond','প্রতি পুকুরের জন্য একটি আলাদা আইডি দিন'],['ชื่อเกษตรกร / ฟาร์ม *','Farmer / farm name *','খামারি / খামারের নাম *'],['ใส่ชื่อเจ้าของบ่อหรือผู้เลี้ยง','Enter the pond owner or farmer name','পুকুরের মালিক বা খামারির নাম লিখুন'],['พื้นที่ / เขต (Upazila)','Area / Upazila','এলাকা / উপজেলা'],['วันที่ปล่อยปลา *','Stocking date *','মাছ মজুদের তারিখ *'],['จำนวนปลาตั้งต้น (ตัว) *','Initial fish count *','প্রাথমিক মাছের সংখ্যা *'],['จำนวนปลาที่ปล่อยลงบ่อครั้งแรก','Number of fish initially stocked','প্রথমে পুকুরে ছাড়া মাছের সংখ্যা'],['น้ำหนักลูกปลาเฉลี่ย (กรัม/ตัว) *','Average fingerling weight (g/fish) *','পোনার গড় ওজন (গ্রাম/মাছ) *'],['น้ำหนักเฉลี่ยต่อตัว หน่วยกรัม','Average weight per fish in grams','প্রতি মাছের গড় ওজন, গ্রামে'],['พื้นที่บ่อ (ตร.ม.)','Pond area (m²)','পুকুরের আয়তন (বর্গমিটার)'],['แหล่งซื้อ / รุ่นลูกปลา (Batch)','Supplier / fingerling batch','সরবরাহকারী / পোনার ব্যাচ'],['ต้นทุนลูกปลา (BDT)','Fingerling cost (BDT)','পোনার খরচ (BDT)'],['ต้นทุนเริ่มต้นอื่น (BDT)','Other initial costs (BDT)','অন্যান্য প্রাথমিক খরচ (BDT)'],['บันทึกข้อมูลบ่อ','Save pond details','পুকুরের তথ্য সংরক্ষণ'],['ขั้นตอน 1: ตั้งค่าบ่อและข้อมูลลูกปลา','Step 1: Set up pond and fingerling details','ধাপ ১: পুকুর ও পোনার তথ্য দিন'],['ช่องที่มี * จำเป็นต้องกรอก','Fields marked * are required','* চিহ্নিত ঘরগুলো পূরণ করা আবশ্যক'],['ข้อมูลชุดลูกปลาและข้อมูลตั้งต้นของบ่อ','Fingerling batch and pond baseline','পোনার ব্যাচ ও পুকুরের প্রাথমিক তথ্য'],
    ['การตรวจเยี่ยมและบันทึกข้อมูล','Visits and farm records','পরিদর্শন ও খামারের রেকর্ড'],['ทะเบียนบ่อและรายละเอียดทุกหมวด Visiting อยู่ในหน้านี้ · กรอกแล้วเทียบ STD ได้ทันที','Pond setup and all Visiting details are here · compare with standards as you enter data','পুকুর নিবন্ধন ও সব পরিদর্শনের তথ্য এখানে · তথ্য দিলেই মানদণ্ডের সঙ্গে তুলনা করুন'],['Visiting · 1 แถวต่อ 1 บ่อต่อ 1 วันที่เข้าเยี่ยม','Visit · one row per pond per visit date','পরিদর্শন · প্রতি তারিখে প্রতি পুকুরের জন্য একটি সারি'],['ข้อมูลรอบการเยี่ยม','Visit details','পরিদর্শনের তথ্য'],['วันที่เข้าเยี่ยม บ่อ และผู้บันทึก','Visit date, pond and recorder','পরিদর্শনের তারিখ, পুকুর ও রেকর্ডকারী'],['วันที่เข้าเยี่ยม *','Visit date *','পরিদর্শনের তারিখ *'],['ลงทะเบียนบ่อก่อน','Register the pond first','আগে পুকুর নিবন্ধন করুন'],['ผู้บันทึก *','Recorded by *','রেকর্ডকারী *'],['อุณหภูมิน้ำ (°C)','Water temperature (°C)','পানির তাপমাত্রা (°C)'],['ประเภทอาหาร *','Feed type *','খাদ্যের ধরন *'],['เลือกประเภทอาหาร','Select feed type','খাদ্যের ধরন নির্বাচন করুন'],['อาหารอนุบาล · Nursery','Nursery feed','নার্সারি খাদ্য'],['อาหารวัยอ่อน · Pre Starter','Pre-starter feed','প্রি-স্টার্টার খাদ্য'],['อาหาร Starter','Starter feed','স্টার্টার খাদ্য'],['อาหาร Grower','Grower feed','গ্রোয়ার খাদ্য'],['อาหาร Finisher','Finisher feed','ফিনিশার খাদ্য'],['อาหารใช้รอบนี้ (kg) *','Feed used this cycle (kg) *','এই চক্রে ব্যবহৃত খাদ্য (কেজি) *'],['รหัสอาหาร / Lot','Feed code / lot','খাদ্যের কোড / লট'],['ราคาอาหาร (BDT/kg)','Feed price (BDT/kg)','খাদ্যের দাম (BDT/কেজি)'],['ปลาตายรอบนี้ (ตัว)','Fish deaths this visit','এই পরিদর্শনে মৃত মাছ'],['จับออก (ตัว)','Fish harvested (count)','আহরিত মাছ (সংখ্যা)'],['น้ำหนักจับ (kg)','Harvest weight (kg)','আহরণের ওজন (কেজি)'],['จำนวนตัวอย่างชั่ง (ตัว) *','Sample size (fish) *','নমুনার সংখ্যা (মাছ) *'],['น้ำหนักเฉลี่ยปัจจุบัน (g/ตัว) *','Current average weight (g/fish) *','বর্তমান গড় ওজন (গ্রাম/মাছ) *'],['ค่าขนส่งรอบนี้ (BDT)','Transport cost this visit (BDT)','এই পরিদর্শনের পরিবহন খরচ (BDT)'],['ยอดสินเชื่อที่ได้รับ (BDT)','Loan received (BDT)','প্রাপ্ত ঋণ (BDT)'],['ดอกเบี้ย/ค่าธรรมเนียมที่จ่ายจริง (BDT)','Interest / fees paid (BDT)','প্রকৃত সুদ / ফি (BDT)'],['แหล่งสินเชื่อ','Lender','ঋণের উৎস'],['รายได้จากการขายรอบนี้ (BDT)','Sales revenue this visit (BDT)','এই পরিদর্শনে বিক্রয় আয় (BDT)'],['ต้นทุนอื่นรอบนี้ (BDT)','Other costs this visit (BDT)','এই পরিদর্শনের অন্যান্য খরচ (BDT)'],['สุขภาพ / พฤติกรรม / การกินอาหาร','Health / behavior / feeding','স্বাস্থ্য / আচরণ / খাদ্য গ্রহণ'],['การดำเนินการ','Action taken','গৃহীত ব্যবস্থা'],['ผลติดตาม / หมายเหตุ','Follow-up / notes','পরবর্তী ফলাফল / নোট'],['เลือกบ่อและกรอกน้ำหนักตัวอย่างเพื่อดูผลเทียบ STD','Select a pond and enter sample weight to compare with standards','মানদণ্ডের সঙ্গে তুলনা দেখতে পুকুর নির্বাচন করে নমুনার ওজন লিখুন'],['บันทึกการเข้าเยี่ยม','Save visit','পরিদর্শন সংরক্ষণ'],['ประวัติการบันทึก','Record history','রেকর্ডের ইতিহাস'],['ทุกบ่อ','All ponds','সব পুকুর'],['ยังไม่มีข้อมูล กรุณาลงทะเบียนบ่อและบันทึกการเข้าเยี่ยม','No data yet. Register a pond and record a visit.','এখনো তথ্য নেই। পুকুর নিবন্ধন করে পরিদর্শন রেকর্ড করুন।'],
    ['การจับปลาเนื้อ · ผลผลิต ต้นทุน และผลตอบแทน','Harvest · production, costs and returns','আহরণ · উৎপাদন, খরচ ও আয়'],['บันทึกการจับและปิดรอบ','Harvest and close cycle','আহরণ ও চক্র সমাপ্তি'],['เลือกบ่อ','Select pond','পুকুর নির্বাচন করুন'],['วันที่จับเสร็จ','Harvest date','আহরণ শেষের তারিখ'],['ผลผลิตปลานิล ณ วันจับ','Tilapia production at harvest','আহরণের সময় তেলাপিয়া উৎপাদন'],['อาหารสะสมและราคาขาย','Cumulative feed and selling price','মোট খাদ্য ও বিক্রয়মূল্য'],['ต้นทุนรอบเลี้ยง (Taka)','Cycle costs (Taka)','চক্রের খরচ (টাকা)'],['สรุปวิเคราะห์หลังจับ','Post-harvest analysis','আহরণ-পরবর্তী বিশ্লেষণ'],['เลือกบ่อและกรอกข้อมูลเพื่อสรุปผล','Select a pond and enter details to view the summary','সারসংক্ষেপ দেখতে পুকুর নির্বাচন করে তথ্য দিন'],['บันทึกผลปิดรอบ','Save cycle results','চক্রের ফলাফল সংরক্ষণ'],['ประวัติผลปิดรอบ','Cycle result history','চক্রের ফলাফলের ইতিহাস'],['ยังไม่มีข้อมูลปิดรอบ','No completed cycles yet','এখনো কোনো চক্র সম্পন্ন হয়নি'],
    ['งบประมาณการเลี้ยง · เทียบต้นทุนจริง','Farm budget · compare actual costs','চাষের বাজেট · প্রকৃত খরচের তুলনা'],['วิเคราะห์ต้นทุนและค่าใช้จ่ายรายเกษตรกร','Cost and expense analysis by farmer','খামারিভিত্তিক খরচ ও ব্যয় বিশ্লেষণ'],['เกษตรกร / ชีต','Farmer / sheet','খামারি / শিট'],['ต้นทุนรวม','Total cost','মোট খরচ'],['รายได้','Revenue','আয়'],['กำไร/ขาดทุน','Profit / loss','লাভ / ক্ষতি'],['ต้นทุน/กก.','Cost/kg','খরচ/কেজি'],['งบประมาณ','Budget','বাজেট'],['เกิดขึ้นจริง','Actual','প্রকৃত'],['ส่วนต่างจริง − งบ','Actual − budget variance','প্রকৃত − বাজেটের পার্থক্য'],['สถานะ','Status','অবস্থা'],['บันทึกงบประมาณรอบเลี้ยง','Save cycle budget','চক্রের বাজেট সংরক্ষণ'],['งบประมาณเทียบกับข้อมูลจริง','Budget vs actual','বাজেট বনাম প্রকৃত'],['เลือกรอบงบประมาณ','Select budget cycle','বাজেট চক্র নির্বাচন করুন'],['ยังไม่มีแผนงบประมาณ','No budget plan yet','এখনো বাজেট পরিকল্পনা নেই'],['ทุกชุดรายงาน','All reports','সব প্রতিবেদন'],['ทุกบริษัทอาหาร','All feed companies','সব খাদ্য কোম্পানি'],['เกษตรกร / รายการ','Farmer / record','খামারি / রেকর্ড'],['ปล่อย (ตัว)','Stocked (fish)','মজুদ (মাছ)'],['รอด (ตัว)','Survived (fish)','বেঁচে থাকা (মাছ)'],['อาหาร (กก.)','Feed (kg)','খাদ্য (কেজি)'],['ผลผลิต (กก.)','Production (kg)','উৎপাদন (কেজি)'],['กำไร','Profit','লাভ'],['ผ่าน','Pass','উত্তীর্ণ'],['ไม่ผ่าน','Below target','লক্ষ্যের নিচে'],
    ['เฝ้าระวังฝนหนัก · บังกลาเทศ','Heavy rain watch · Bangladesh','ভারী বৃষ্টির সতর্কতা · বাংলাদেশ'],['พยากรณ์รายพื้นที่ 7 วัน เพื่อเตรียมดูแลบ่อปลา','7-day local forecast to help prepare pond care','পুকুরের যত্নের প্রস্তুতির জন্য ৭ দিনের স্থানীয় পূর্বাভাস'],['+ เพิ่มพื้นที่','+ Add area','+ এলাকা যোগ করুন'],['อัปเดตพยากรณ์','Refresh forecast','পূর্বাভাস হালনাগাদ করুন'],['กำลังโหลดข้อมูลพยากรณ์อากาศ…','Loading weather forecast…','আবহাওয়ার পূর্বাভাস লোড হচ্ছে…'],['สถานะบ่อปลา','Pond status','পুকুরের অবস্থা'],['ภาพรวมการเลี้ยงในแต่ละบ่อ','Production overview by pond','প্রতি পুকুরের চাষের সারসংক্ষেপ'],['ดูทั้งหมด →','View all →','সব দেখুন →'],['กำลังเลี้ยง','In production','চাষ চলছে'],['จัดการ →','Manage →','ব্যবস্থাপনা →'],['คลังอาหารปลา','Feed inventory','মাছের খাদ্য মজুত'],['อัปเดตสต็อกล่าสุดวันนี้','Stock last updated today','আজ সর্বশেষ মজুত হালনাগাদ হয়েছে'],['สรุปปริมาณอาหารแยกตามชนิด','Feed quantity by type','ধরন অনুযায়ী খাদ্যের পরিমাণ'],['ประเภทอาหาร','Feed type','খাদ্যের ধরন'],['จำนวนบันทึก','Records','রেকর্ডের সংখ্যা'],['อาหารสะสม (kg)','Cumulative feed (kg)','মোট খাদ্য (কেজি)'],['ต้นทุนที่มีราคา (Taka)','Priced cost (Taka)','মূল্যসহ খরচ (টাকা)'],['ไปบันทึกอาหารในหน้า ระหว่างการเลี้ยง','Record feed under During grow-out','চাষ চলাকালীন পাতায় খাদ্য রেকর্ড করুন'],
    ['บันทึกข้อมูล','Record details','তথ্য রেকর্ড করুন'],['ข้อมูลนี้จะบันทึกไว้ในอุปกรณ์ที่กำลังใช้งาน','This information is saved on the current device','এই তথ্য বর্তমান ডিভাইসে সংরক্ষিত হবে'],['วันที่บันทึก','Record date','রেকর্ডের তারিখ'],['บ่อ / ตำแหน่ง','Pond / location','পুকুর / অবস্থান'],['ค่าที่ตรวจ / รายละเอียด','Measurement / details','পরিমাপ / বিবরণ'],['สิ่งผิดปกติหรือข้อสังเกต','Issue or observation','সমস্যা বা পর্যবেক্ষণ'],['ถ้าไม่มี ระบุว่าไม่พบ','Enter “none” if not applicable','না থাকলে “নেই” লিখুন'],['การดำเนินการ / ผู้รับผิดชอบ','Action / responsible person','পদক্ষেপ / দায়িত্বপ্রাপ্ত ব্যক্তি'],['ผลติดตาม','Follow-up result','পরবর্তী ফলাফল'],['ผลเป็นอย่างไร หรือนัดติดตามเมื่อใด','What was the result, or when is follow-up due?','ফলাফল কী, অথবা পরবর্তী অনুসরণ কবে?'],['ยกเลิก','Cancel','বাতিল'],['ปิด','Close','বন্ধ করুন'],['ติดตั้งแอป','Install app','অ্যাপ ইনস্টল করুন'],['ติดตั้งแอปฟาร์มดี','Install Farm Dee app','ফার্ম ডি অ্যাপ ইনস্টল করুন'],['สมัครบัญชี','Create account','অ্যাকাউন্ট তৈরি করুন'],['เข้าสู่ระบบ','Sign in','সাইন ইন'],['ชื่อผู้ใช้','Username','ব্যবহারকারীর নাম'],['รหัสผ่าน','Password','পাসওয়ার্ড'],['กำลังเชื่อมต่อระบบฟาร์ม','Connecting to farm system','খামার সিস্টেমে সংযোগ হচ্ছে'],['ตรวจสอบบัญชีและสิทธิ์การใช้งาน','Checking account and access','অ্যাকাউন্ট ও প্রবেশাধিকার যাচাই হচ্ছে'],['ข้อมูลไม่ถูกต้อง','The information is incorrect','তথ্য সঠিক নয়'],['รอผู้ดูแลอนุมัติ','Pending administrator approval','প্রশাসকের অনুমোদনের অপেক্ষায়'],['ออกจากระบบ','Sign out','সাইন আউট'],['แจ้งเตือน','Notifications','বিজ্ঞপ্তি'],['ปิดหน้าต่าง','Close window','উইন্ডো বন্ধ করুন'],['ไม่พบข้อมูล','No data found','কোনো তথ্য পাওয়া যায়নি'],['กำลังโหลด…','Loading…','লোড হচ্ছে…'],['โปรดกรอกข้อมูลให้ครบ','Please complete all required fields','সব আবশ্যক তথ্য পূরণ করুন'],['บันทึกสำเร็จ','Saved successfully','সফলভাবে সংরক্ষিত'],['บันทึกไม่สำเร็จ','Could not save','সংরক্ষণ করা যায়নি'],['ดาวน์โหลด','Download','ডাউনলোড'],['ค้นหา','Search','অনুসন্ধান'],['ทั้งหมด','All','সব'],['อื่น ๆ','Other','অন্যান্য'],['หมายเหตุ','Notes','নোট'],['วันที่','Date','তারিখ'],['ชื่อ','Name','নাম'],['รายละเอียด','Details','বিবরণ'],['ราคา','Price','দাম'],['จำนวน','Quantity','পরিমাণ'],['น้ำหนัก','Weight','ওজন'],['ต้นทุน','Cost','খরচ'],['รายงาน','Reports','প্রতিবেদন'],['เดือน','month','মাস'],['วันนี้','Today','আজ'],['บ่อ','Pond','পুকুর'],
    ["คำขอสมัครอยู่ระหว่างอนุมัติ","Account request pending approval","অ্যাকাউন্টের অনুরোধ অনুমোদনের অপেক্ষায়"],
    ["บัญชีของคุณยังไม่ได้รับอนุมัติจากผู้ดูแล","Your account has not yet been approved by an administrator","প্রশাসক এখনো আপনার অ্যাকাউন্ট অনুমোদন করেননি"],
    ["เมื่อแอดมินอนุมัติแล้ว ให้เข้าสู่ระบบด้วยชื่อผู้ใช้และ PIN เดิมอีกครั้ง","Once approved, sign in again with the same username and PIN","অনুমোদনের পর একই ব্যবহারকারীর নাম ও পিন দিয়ে আবার সাইন ইন করুন"],
    ["ยังไม่สามารถเข้าใช้ระบบ","Access is not available yet","এখনো প্রবেশ করা যাচ্ছে না"],
    ["กรุณาติดต่อผู้ดูแลฟาร์ม","Please contact the farm administrator","খামার প্রশাসকের সঙ্গে যোগাযোগ করুন"],
    ["ไม่มีคำขอใหม่","No new requests","কোনো নতুন অনুরোধ নেই"],
    ["อนุมัติ","Approve","অনুমোদন করুন"],
    ["อนุมัติไม่สำเร็จ ตรวจสอบกฎ Firestore","Approval failed. Check Firestore rules.","অনুমোদন ব্যর্থ। Firestore নিয়ম যাচাই করুন"],
    ["อนุมัติผู้ใช้","Approve user","ব্যবহারকারী অনুমোদন করুন"],
    ["จัดการผู้ใช้และข้อมูลตั้งต้น","Manage users and baseline data","ব্যবহারকারী ও প্রাথমিক তথ্য ব্যবস্থাপনা"],
    ["อนุมัติผู้ใช้ก่อนให้เข้าถึงข้อมูลฟาร์ม","Approve users before farm access","খামারে প্রবেশের আগে ব্যবহারকারী অনুমোদন করুন"],
    ["เชื่อมต่ออินเทอร์เน็ตไม่ได้ กรุณาลองอีกครั้ง","Could not connect to the internet. Please try again.","ইন্টারনেটে সংযোগ করা যায়নি। আবার চেষ্টা করুন"],
    ["ทำรายการไม่สำเร็จ กรุณาตรวจข้อมูลแล้วลองอีกครั้ง","Could not complete the request. Check the information and try again.","অনুরোধটি সম্পন্ন হয়নি। তথ্য যাচাই করে আবার চেষ্টা করুন"],
    ["ชื่อผู้ใช้นี้มีผู้ใช้แล้ว","This username is already taken","এই ব্যবহারকারীর নামটি ইতিমধ্যে নেওয়া হয়েছে"],
    ["ชื่อผู้ใช้หรือ PIN ไม่ถูกต้อง","Username or PIN is incorrect","ব্যবহারকারীর নাম বা পিন ভুল"],
    ["กรุณาใส่ PIN ตัวเลข 6–8 หลัก","Enter a 6–8 digit PIN","৬–৮ সংখ্যার পিন দিন"],
    ["PIN ต้องมีอย่างน้อย 6 หลัก","PIN must be at least 6 digits","পিন কমপক্ষে ৬ সংখ্যার হতে হবে"],
    ["กรองบริษัทอาหาร","Filter feed company","খাদ্য কোম্পানি ফিল্টার করুন"],
    ["ค้นหาชื่อเกษตรกร","Search farmer name","খামারির নাম খুঁজুন"],
    ["ค้นหาเมือง / เขต","Search city / area","শহর / এলাকা খুঁজুন"],
    ["งานวันนี้","Today’s tasks","আজকের কাজ"],
    ["เพิ่มงาน","Add task","কাজ যোগ করুন"],
    ["มกราคม","January","জানুয়ারি"],
    ["กุมภาพันธ์","February","ফেব্রুয়ারি"],
    ["มีนาคม","March","মার্চ"],
    ["เมษายน","April","এপ্রিল"],
    ["พฤษภาคม","May","মে"],
    ["มิถุนายน","June","জুন"],
    ["กรกฎาคม","July","জুলাই"],
    ["สิงหาคม","August","আগস্ট"],
    ["กันยายน","September","সেপ্টেম্বর"],
    ["ตุลาคม","October","অক্টোবর"],
    ["พฤศจิกายน","November","নভেম্বর"],
    ["ธันวาคม","December","ডিসেম্বর"],
    ["วันจันทร์","Monday","সোমবার"],
    ["วันอังคาร","Tuesday","মঙ্গলবার"],
    ["วันพุธ","Wednesday","বুধবার"],
    ["วันพฤหัสบดี","Thursday","বৃহস্পতিবার"],
    ["วันศุกร์","Friday","শুক্রবার"],
    ["วันเสาร์","Saturday","শনিবার"],
    ["วันอาทิตย์","Sunday","রবিবার"],
    ["เช่น BD-01 หรือ POND-01","e.g. BD-01 or POND-01","যেমন BD-01 বা POND-01"],
    ["เช่น Mr. Shaiful","e.g. Mr. Shaiful","যেমন Mr. Shaiful"],
    ["เช่น Gazipur / Upazila","e.g. Gazipur / Upazila","যেমন গাজীপুর / উপজেলা"],
    ["ผลผลิตและรายได้","Production & revenue","উৎপাদন ও আয়"],
    ["สถิติย้อนหลัง 6 เดือน","6-month history","গত ৬ মাসের পরিসংখ্যান"],
    ["ผลผลิต (กก.) รายได้ (พันบาท)","Production (kg) · Revenue (thousand BDT)","উৎপাদন (কেজি) · আয় (হাজার BDT)"],
    ["คุณภาพน้ำ","Water quality","পানির গুণমান"],
    ["ตรวจล่าสุดวันนี้ 08:30 น.","Last checked today at 08:30","আজ ০৮:৩০-এ সর্বশেষ পরীক্ষা"],
    ["รายละเอียด →","Details →","বিস্তারিত →"],
    ["อุณหภูมิน้ำ","Water temperature","পানির তাপমাত্রা"],
    ["ค่ามาตรฐาน","Standard range","মানদণ্ড"],
    ["ออกซิเจนละลายน้ำ","Dissolved oxygen","দ্রবীভূত অক্সিজেন"],
    ["แอมโมเนีย","Ammonia","অ্যামোনিয়া"],
    ["งานวันนี้","Today’s tasks","আজকের কাজ"],
    ["รายการเสร็จแล้ว","completed tasks","সম্পন্ন কাজ"],
    ["ให้อาหารปลา รอบเช้า","Feed fish · morning round","মাছকে খাবার দিন · সকালের পর্ব"],
    ["ให้อาหารปลา รอบบ่าย","Feed fish · afternoon round","মাছকে খাবার দিন · বিকেলের পর্ব"],
    ["ตรวจวัดคุณภาพน้ำ","Check water quality","পানির গুণমান পরীক্ষা করুন"],
    ["ทำความสะอาดเครื่องตีน้ำ","Clean the aerator","এয়ারেটর পরিষ্কার করুন"],
    ["อาหารปลานิล","Tilapia feed","তেলাপিয়া খাদ্য"],
    ["อาหารปลาดุก","Catfish feed","ক্যাটফিশ খাদ্য"],
    ["อาหารเม็ดลอย · ควรมี 200 กก.","Floating pellets · target 200 kg","ভাসমান পেলেট · লক্ষ্য ২০০ কেজি"],
    ["อาหารเม็ดจม · ควรมี 150 กก.","Sinking pellets · target 150 kg","ডুবন্ত পেলেট · লক্ষ্য ১৫০ কেজি"],
    ["เกณฑ์ฝนหนักตาม BMD: 44–88 มม./วัน · ฝนหนักมาก: >88 มม./วัน · พยากรณ์โดย Open-Meteo (แบบจำลองสภาพอากาศ ไม่ใช่ประกาศเตือนภัยจาก BMD) · ต้องเชื่อมต่ออินเทอร์เน็ต","BMD heavy rain: 44–88 mm/day · very heavy rain: >88 mm/day · Open-Meteo forecast model, not an official BMD warning · Internet required","BMD অনুযায়ী ভারী বৃষ্টি: ৪৪–৮৮ মিমি/দিন · অতি ভারী বৃষ্টি: >৮৮ মিমি/দিন · Open-Meteo পূর্বাভাস মডেল, এটি BMD-এর সরকারি সতর্কতা নয় · ইন্টারনেট প্রয়োজন"],
    ["กำลังเรียกพยากรณ์อากาศรายพื้นที่…","Loading local weather forecasts…","স্থানীয় আবহাওয়ার পূর্বাভাস লোড হচ্ছে…"],
    ["ไม่พบพื้นที่ที่คาดว่าจะมีฝนหนัก","No areas forecast to receive heavy rain","কোনো এলাকায় ভারী বৃষ্টির পূর্বাভাস নেই"],
    ["สมัครได้โดยไม่ต้องใช้อีเมล แต่ต้องรอผู้ดูแลอนุมัติก่อนใช้งาน","No email is needed to register, but an administrator must approve your account first.","নিবন্ধনে ইমেইল লাগবে না, তবে ব্যবহারের আগে প্রশাসকের অনুমোদন লাগবে।"],
    ["ใช้ชื่อผู้ใช้และ PIN ของคุณ ข้อมูลฟาร์มจะเปิดให้เฉพาะบัญชีที่แอดมินอนุมัติแล้ว","Use your username and PIN. Farm data is available only to administrator-approved accounts.","আপনার ব্যবহারকারীর নাম ও পিন দিন। প্রশাসক-অনুমোদিত অ্যাকাউন্টই খামারের তথ্য দেখতে পারবে।"],
    ["เข้าสู่ระบบฟาร์ม","Sign in to the farm","খামারে সাইন ইন করুন"],
    ["PIN (6–8 หลัก)","PIN (6–8 digits)","পিন (৬–৮ সংখ্যা)"],
    ["ทั้งหมด","All","সব"],
    ["ทุกเกษตรกร","All farmers","সব খামারি"],
    ["แนวโน้มน้ำหนักเฉลี่ย","Average weight trend","গড় ওজনের প্রবণতা"],
    ["เลือกเกษตรกร","Select farmer","খামারি নির্বাচন করুন"],
    ["ข้อมูลสมมติจากรายงาน 4 ชีต · แสดงแยกจากชุด Proof และข้อมูลบันทึกจริง","Sample data from four report sheets · shown separately from Proof and actual records","চারটি রিপোর্ট শিটের নমুনা তথ্য · Proof ও প্রকৃত রেকর্ড থেকে আলাদা"],
    ["แสดงบ่อทั้งหมดแล้ว","Showing all ponds","সব পুকুর দেখানো হচ্ছে"],
    ["ดูทั้งหมด →","View all →","সব দেখুন →"],
    ["บ่อใหม่/บ่อเดิม","new/existing pond","নতুন/পুরোনো পুকুর"],
    ["คันบ่อ ดิน pH น้ำ และระบบระบาย","pond banks, soil, water pH and drainage","পুকুরের পাড়, মাটি, পানির pH ও নিষ্কাশন ব্যবস্থা"],
    ["แหล่งฟาร์ม/Batch · ขนส่ง · จำนวนรับและปล่อย · การปรับสภาพ","source farm/batch · transport · received and stocked quantity · acclimation","উৎস খামার/ব্যাচ · পরিবহন · গ্রহণ ও মজুদের সংখ্যা · অভিযোজন"],
    ["DO · อุณหภูมิ · pH · ความโปร่งใส · TAN · Nitrite · สี/สภาพน้ำ","DO · temperature · pH · transparency · TAN · nitrite · water color/condition","DO · তাপমাত্রা · pH · স্বচ্ছতা · TAN · নাইট্রাইট · পানির রং/অবস্থা"],
    ["ชนิดและปริมาณ · เวลา/มื้อ · ความเร็วการกิน · อาหารเหลือ","type and quantity · time/meal · feeding speed · leftover feed","ধরন ও পরিমাণ · সময়/খাবার · খাওয়ার গতি · অবশিষ্ট খাদ্য"],
    ["สุ่มชั่ง/วัด · วันที่และวิธีสุ่ม · ABW · ADG · เทียบเป้าหมาย","sample weighing/measurement · date and method · ABW · ADG · target comparison","নমুনা ওজন/পরিমাপ · তারিখ ও পদ্ধতি · ABW · ADG · লক্ষ্যের সঙ্গে তুলনা"],
    ["พฤติกรรม · การกิน · สภาพผิว/เหงือก · จำนวนตาย · การวินิจฉัย","behavior · feeding · skin/gill condition · mortality · diagnosis","আচরণ · খাদ্যগ্রহণ · ত্বক/ফুলকার অবস্থা · মৃত্যু · রোগ নির্ণয়"],
    ["สุ่มชั่ง · จำนวน/น้ำหนักที่จับ · ประเมินปลาคงเหลือแยกชนิด","sample weighing · harvested quantity/weight · estimate remaining fish by species","নমুনা ওজন · আহরিত মাছের সংখ্যা/ওজন · প্রজাতি অনুযায়ী অবশিষ্ট মাছের হিসাব"],
    ["SR · FCR · ADG · ผลผลิต · ต้นทุน/รายได้ · กำไรต่อบ่อ","SR · FCR · ADG · production · costs/revenue · profit per pond","SR · FCR · ADG · উৎপাদন · খরচ/আয় · প্রতি পুকুরের লাভ"],
    ["วันที่พบ · ความผิดปกติ/สาเหตุ · แนวทางแก้ · ผู้รับผิดชอบ · ผลติดตาม","date found · issue/cause · corrective action · owner · follow-up result","শনাক্তের তারিখ · সমস্যা/কারণ · সংশোধনী পদক্ষেপ · দায়িত্বপ্রাপ্ত ব্যক্তি · অনুসরণের ফলাফল"],
    ["ข้อมูลรายตัว","farmer-level report","খামারিভিত্তিক প্রতিবেদন"],
    ["ข้อมูลสมมติจากรายงาน 4 ชีต · แสดงแยกจากชุด Proof และข้อมูลบันทึกจริง","Sample data from four report sheets · kept separate from Proof and actual records","চারটি রিপোর্ট শিটের নমুনা তথ্য · Proof ও প্রকৃত রেকর্ড থেকে আলাদা"],
    ["เลือกเกษตรกร","Select farmer","খামারি নির্বাচন করুন"],
    ["ทุกเกษตรกร","All farmers","সব খামারি"],
    ["ตาย","Mortality","মৃত্যু"],
    ["รอด","Survival","বেঁচে থাকা"],
    ["อาหารสะสม","Cumulative feed","মোট খাদ্য"],
    ["น้ำหนักเฉลี่ยล่าสุด","Latest average weight","সর্বশেষ গড় ওজন"],
    ["ชีวมวลประมาณการ","Estimated biomass","আনুমানিক বায়োমাস"],
    ["แนวโน้มน้ำหนักเฉลี่ย","Average weight trend","গড় ওজনের প্রবণতা"],
    ["ข้อมูลในไฟล์นี้","In this file","এই ফাইলে"],
    ["เป็นรายงานติดตามการเลี้ยงแยกตามเกษตรกร ไม่ใช่ข้อมูลชั่งน้ำหนักปลาเป็นรายตัว","is a grow-out report by farmer, not individual fish weight measurements","এটি খামারিভিত্তিক চাষের প্রতিবেদন, প্রতিটি মাছের ওজনের তথ্য নয়"],
    ["ค่าที่รายงานในไฟล์","values reported in the file","ফাইলে দেওয়া মান"],
    ["อัปเดต","Updated","হালনাগাদ"],
    ["โหลดได้","loaded","লোড হয়েছে"],
    ["พื้นที่","areas","এলাকা"],
    ["ไม่พบฝนหนัก","No heavy rain","ভারী বৃষ্টি নেই"],
    ["โอกาส","Chance","সম্ভাবনা"],
    ["เพิ่มพื้นที่","Add area","এলাকা যোগ করুন"],
    ["คาดว่าจะมีฝนหนัก","forecast to receive heavy rain","ভারী বৃষ্টির পূর্বাভাস রয়েছে"],
    ["ปกติ","Normal","স্বাভাবিক"],
    ["ปลานิล","Tilapia","তেলাপিয়া"],
    ["ปลาดุก","Catfish","ক্যাটফিশ"],
    ["ปลาตะเพียน","Silver barb","সিলভার বার্ব"],
    ["ใกล้จับขาย","Nearly ready for harvest","আহরণের কাছাকাছি"],
    ["รอบเช้า","morning round","সকালের পর্ব"],
    ["รอบบ่าย","afternoon round","বিকেলের পর্ব"],
    ["อาหารเม็ดโปรตีน","protein pellets","প্রোটিন পেলেট"],
    ["ควรมี","target","লক্ষ্য"],
    ["Sign in ฟาร์ม","Farm sign-in","খামারে সাইন ইন করুন"],
    ["ใช้ Username และ PIN ของคุณ ข้อมูลฟาร์มจะเปิดให้เฉพาะบัญชีที่แอดมินอนุมัติแล้ว","Use your username and PIN. Farm data is available only to administrator-approved accounts.","আপনার ব্যবহারকারীর নাম ও PIN দিন। প্রশাসক অনুমোদিত অ্যাকাউন্টই খামারের তথ্য দেখতে পারবে।"]
    ,
    ["แยกPondใหม่/Pondเดิม","new/existing pond","নতুন/পুরোনো পুকুর"],
    ["คันPond ดิน pH น้ำ และระบบระบาย","pond banks, soil, water pH and drainage","পুকুরের পাড়, মাটি, পানির pH ও নিষ্কাশন ব্যবস্থা"],
    ["จำนวนรับและปล่อย","received and stocked quantity","গ্রহণ ও মজুদের সংখ্যা"],
    ["อุณหภูมิ","temperature","তাপমাত্রা"],
    ["ความโปร่งใส","transparency","স্বচ্ছতা"],
    ["สี/สภาพน้ำ","water color/condition","পানির রং/অবস্থা"],
    ["วันที่และวิธีสุ่ม","date and sampling method","তারিখ ও নমুনা নেওয়ার পদ্ধতি"],
    ["เทียบเป้าหมาย","target comparison","লক্ষ্যের সঙ্গে তুলনা"],
    ["สภาพผิว/เหงือก","skin/gill condition","ত্বক/ফুলকার অবস্থা"],
    ["จำนวนตาย","mortality","মৃত্যুর সংখ্যা"],
    ["การวินิจฉัย","diagnosis","রোগ নির্ণয়"],
    ["จำนวน/น้ำหนักที่จับ","harvest quantity/weight","আহরণের সংখ্যা/ওজন"],
    ["ประเมินปลาคงเหลือแยกชนิด","estimate remaining fish by species","প্রজাতি অনুযায়ী অবশিষ্ট মাছের হিসাব"],
    ["ผลผลิต","production","উৎপাদন"],
    ["กำไรต่อPond","profit per pond","প্রতি পুকুরের লাভ"],
    ["วันที่พบ","date found","শনাক্তের তারিখ"],
    ["ความผิดปกติ/สาเหตุ","issue/cause","সমস্যা/কারণ"],
    ["แนวทางแก้","corrective action","সংশোধনী পদক্ষেপ"],
    ["ผู้รับผิดชอบ","person responsible","দায়িত্বপ্রাপ্ত ব্যক্তি"],
    ["ผลติดตาม","follow-up result","অনুসরণের ফলাফল"],
    ["วิเคราะห์ข้อมูลรายฟาร์ม · จากไฟล์ข้อมูลรายตัว","Farm analysis · from the farmer-level workbook","খামার বিশ্লেষণ · খামারিভিত্তিক ওয়ার্কবুক থেকে"],
    ["ข้อมูลสมมติจากรายงาน 4 ชีต · แสดงแยกจากชุด Proof และข้อมูลบันทึกจริง","Sample data from four report sheets · separate from Proof and actual records","চারটি রিপোর্ট শিটের নমুনা তথ্য · Proof ও প্রকৃত রেকর্ড থেকে আলাদা"],
    ["ในไฟล์นี้ “ข้อมูลรายตัว” เป็นรายงานติดตามการเลี้ยงแยกตามเกษตรกร ไม่ใช่ข้อมูลชั่งน้ำหนักปลาเป็นรายตัว · ค่า FCR/ADG ด้านล่างเป็นค่าที่รายงานในไฟล์ และเทียบกับ STD ของฟาร์มที่ตั้งไว้","In this workbook, farmer-level data tracks production by farmer; it is not individual fish weighing data. FCR and ADG are workbook values compared with the farm standards.","এই ওয়ার্কবুকে খামারিভিত্তিক তথ্য প্রতিটি খামারের উৎপাদন অনুসরণ করে; এটি প্রতিটি মাছের ওজনের তথ্য নয়। FCR ও ADG ওয়ার্কবুকের মান, যা খামারের মানদণ্ডের সঙ্গে তুলনা করা হয়েছে।"],
    ["ชีวมวลประมาณการ = จำนวนปลาคงเหลือตามหัวรายงาน × น้ำหนักเฉลี่ยล่าสุด · ค่าที่คำนวณนี้ไม่ใช่ยอดจับจริง · STD ADG/FCR/อัตรารอดใช้ค่าที่คุณกำหนด 3.5 / 1.2 / 75%","Estimated biomass = fish remaining in the report × latest average weight. This estimate is not actual harvest. Farm targets are ADG 3.5, FCR 1.2 and survival 75%.","আনুমানিক বায়োমাস = রিপোর্টে অবশিষ্ট মাছের সংখ্যা × সর্বশেষ গড় ওজন। এটি প্রকৃত আহরণের পরিমাণ নয়। খামারের লক্ষ্য: ADG ৩.৫, FCR ১.২ এবং বেঁচে থাকার হার ৭৫%।"],
    ["ตาย (ตัว)","Dead (fish)","মৃত (মাছ)"],
    ["รอด (%)","Survival (%)","বেঁচে থাকা (%)"],
    ["อาหารสะสม (กก.)","Cumulative feed (kg)","মোট খাদ্য (কেজি)"],
    ["น้ำหนักเฉลี่ยล่าสุด (ก.)","Latest average weight (g)","সর্বশেষ গড় ওজন (গ্রাম)"],
    ["FCR สะสม","Cumulative FCR","মোট FCR"],
    ["ชีวมวลประมาณการ (กก.)","Estimated biomass (kg)","আনুমানিক বায়োমাস (কেজি)"],
    ["น้ำหนักเฉลี่ยปัจจุบัน (กรัม/ตัว)","Current average weight (g/fish)","বর্তমান গড় ওজন (গ্রাম/মাছ)"],
    ["น้ำหนัก STD ในไฟล์ (กรัม/ตัว)","Workbook weight standard (g/fish)","ওয়ার্কবুকের ওজনের মানদণ্ড (গ্রাম/মাছ)"],
    ["เทียบ STD ในไฟล์","Compared with workbook standard","ওয়ার্কবুকের মানদণ্ডের সঙ্গে তুলনা"],
    ["เทียบเป้าหมายฟาร์ม 700 กรัม","Compared with farm target of 700 g","খামারের ৭০০ গ্রামের লক্ষ্যের সঙ্গে তুলনা"],
    ["BMD heavy rain: 44–88 mm/day · very heavy rain: >88 mm/day · Open-Meteo forecast model, not an official BMD warning · Internet required","BMD heavy rain: 44–88 mm/day · very heavy rain: >88 mm/day · Open-Meteo forecast model, not an official BMD warning · Internet required","BMD ভারী বৃষ্টি: ৪৪–৮৮ মিমি/দিন · অতি ভারী বৃষ্টি: >৮৮ মিমি/দিন · Open-Meteo পূর্বাভাস মডেল, BMD-এর সরকারি সতর্কতা নয় · ইন্টারনেট প্রয়োজন"],
    ["ไม่พบพื้นที่ที่คาดว่าจะมีฝนหนัก (≥44 มม./วัน) ในพยากรณ์ 7 วัน","No areas forecast to receive heavy rain (≥44 mm/day) in the 7-day forecast","৭ দিনের পূর্বাভাসে কোনো এলাকায় ভারী বৃষ্টির পূর্বাভাস নেই (≥৪৪ মিমি/দিন)"],
    ["ตรวจล่าสุดวันนี้ 08:30 น.","Last checked today at 08:30","আজ ০৮:৩০-এ সর্বশেষ পরীক্ষা"],
    ["ค่ามาตรฐาน 26–30 °C","Standard range: 26–30 °C","মানদণ্ড: ২৬–৩০ °C"],
    ["ค่ามาตรฐาน 6.5–8.5","Standard range: 6.5–8.5","মানদণ্ড: ৬.৫–৮.৫"],
    ["ค่ามาตรฐาน มากกว่า 5 mg/L","Standard: above 5 mg/L","মানদণ্ড: ৫ mg/L-এর বেশি"],
    ["ค่ามาตรฐาน น้อยกว่า 0.5 mg/L","Standard: below 0.5 mg/L","মানদণ্ড: ০.৫ mg/L-এর কম"],
    ["อาหารปลานิล 30%","Tilapia feed 30%","তেলাপিয়া খাদ্য ৩০%"],
    ["อาหารปลาดุก 25%","Catfish feed 25%","ক্যাটফিশ খাদ্য ২৫%"],
    ["อาหารเม็ดลอย · ควรมี 200 kg","Floating pellets · target 200 kg","ভাসমান পেলেট · লক্ষ্য ২০০ কেজি"],
    ["อาหารเม็ดจม · ควรมี 150 kg","Sinking pellets · target 150 kg","ডুবন্ত পেলেট · লক্ষ্য ১৫০ কেজি"],
    ["Record fish samples from Visiting do not include feed type, so records can be grouped by feed type when staff select it while saving.","Visiting sample records do not include feed type. Records can be grouped by feed type when staff select it while saving.","Visiting নমুনা রেকর্ডে খাদ্যের ধরন নেই। সংরক্ষণের সময় কর্মীরা ধরন বেছে নিলে রেকর্ডগুলো ধরন অনুযায়ী দেখানো যাবে।"],
    ["Record fishอย่างจาก Visiting ไม่มีการระบุชนิดอาหาร จึงแสดงแยกประเภทได้เมื่อทีมงานเลือกชนิดตอนบันทึกข้อมูล","Visiting sample records do not include feed type. Records can be grouped by feed type when staff select it while saving.","Visiting নমুনা রেকর্ডে খাদ্যের ধরন নেই। সংরক্ষণের সময় কর্মীরা ধরন বেছে নিলে রেকর্ডগুলো ধরন অনুযায়ী দেখানো যাবে।"],
    ["ตรวจวัดคุณภาพน้ำ","Check water quality","পানির গুণমান পরীক্ষা করুন"],
    ["ให้อาหารปลา รอบเช้า","Feed fish · morning round","সকালের খাবার দিন"],
    ["ให้อาหารปลา รอบบ่าย","Feed fish · afternoon round","বিকেলের খাবার দিন"],
    ["ทำความสะอาดเครื่องตีน้ำ","Clean the aerator","এয়ারেটর পরিষ্কার করুন"],
    ["ตรวจสอบทางระบายน้ำและเตรียมโรยปูนขาวบริเวณขอบบ่อตามแนวทางฟาร์ม","Check drainage and prepare to apply lime along pond edges according to farm guidance.","নিষ্কাশন ব্যবস্থা পরীক্ষা করুন এবং খামারের নির্দেশনা অনুযায়ী পুকুরের ধারে চুন প্রয়োগের প্রস্তুতি নিন।"],
    ["เพิ่มพื้นที่","Add area","এলাকা যোগ করুন"],
    ["โหลดไม่ได้","Unavailable","পাওয়া যায়নি"],
    ["เชื่อมต่อข้อมูลพยากรณ์ไม่สำเร็จ","Could not connect to forecast data","পূর্বাভাসের তথ্যের সঙ্গে সংযোগ করা যায়নি"],
    ["ฝนหนักมาก","Very heavy rain","অতি ভারী বৃষ্টি"],
    ["คาดฝนหนัก","Heavy rain forecast","ভারী বৃষ্টির পূর্বাভাস"],
    ["ยังไม่พบฝนหนัก","No heavy rain forecast","ভারী বৃষ্টির পূর্বাভাস নেই"],
    ["พิมพ์ชื่อพื้นที่อย่างน้อย 2 ตัวอักษร","Enter at least two characters for an area name","এলাকার নামে অন্তত দুইটি অক্ষর লিখুন"],
    ["กำลังค้นหาพื้นที่ในบังกลาเทศ…","Searching Bangladesh for this area…","বাংলাদেশে এলাকাটি খোঁজা হচ্ছে…"],
    ["ไม่พบพื้นที่ในบังกลาเทศ","Area not found in Bangladesh","বাংলাদেশে এলাকাটি পাওয়া যায়নি"],
    ["เพิ่มพื้นที่แล้ว กำลังโหลดพยากรณ์…","Area added. Loading forecast…","এলাকা যোগ হয়েছে। পূর্বাভাস লোড হচ্ছে…"],
    ["ค้นหาพื้นที่ไม่ได้ กรุณาตรวจอินเทอร์เน็ตและลองอีกครั้ง","Could not search for the area. Check your internet connection and try again.","এলাকা খোঁজা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।"],
    ["แยกบ่อใหม่/บ่อเดิม","new/existing pond","নতুন/পুরোনো পুকুর"],
    ["กำลังเลี้ยง","In production","চাষ চলছে"],
    ["พักบ่อ","Resting","বিশ্রামে"],
    ["เตรียมบ่อรอบใหม่","Preparing for the next cycle","পরবর্তী চক্রের জন্য পুকুর প্রস্তুতি"],
    ["เดือน","months","মাস"],
    ["น้ำหนักเฉลี่ยปัจจุบัน (กรัม/ตัว)","Current average weight (g/fish)","বর্তমান গড় ওজন (গ্রাম/মাছ)"],
    ["น้ำหนัก STD ในไฟล์ (กรัม/ตัว)","Workbook weight standard (g/fish)","ওয়ার্কবুকের ওজনের মানদণ্ড (গ্রাম/মাছ)"],
    ["ปล่อย (ตัว)","Stocked (fish)","মজুদ (মাছ)"],
    ["FCR สะสมรายงาน","Cumulative FCR report","মোট FCR প্রতিবেদন"],
    ["ADG รายงาน","Reported ADG","প্রতিবেদিত ADG"],
    ["จำนวนรายงาน","Reports","প্রতিবেদন"],
    ["เกษตรกร","Farmers","খামারি"],
    ["น้ำหนักเฉลี่ยล่าสุด (ก.)","Latest average weight (g)","সর্বশেষ গড় ওজন (গ্রাম)"],
    ["ต้นทุนที่มีราคา (Taka)","Priced cost (BDT)","মূল্যযুক্ত খরচ (BDT)"],
    ["รายการตัวอย่างจาก Visiting ไม่มีการระบุชนิดอาหาร จึงแสดงแยกประเภทได้เมื่อทีมงานเลือกชนิดตอนบันทึก","Visiting sample records do not specify feed type. They can be grouped by type when staff select it during entry.","Visiting নমুনা রেকর্ডে খাদ্যের ধরন নেই। কর্মীরা তথ্য দেওয়ার সময় ধরন বেছে নিলে সেগুলো আলাদা করে দেখানো যাবে।"],
    ["ไม่พบพื้นที่ที่คาดว่าจะมีฝนหนัก (≥44 มม./วัน) ในพยากรณ์ 7 วัน","No areas forecast to receive heavy rain (≥44 mm/day) in the 7-day forecast","৭ দিনের পূর্বাভাসে কোনো এলাকায় ভারী বৃষ্টির পূর্বাভাস নেই (≥৪৪ মিমি/দিন)"],
    ["ในพยากรณ์","in the forecast","পূর্বাভাসে"],
    ["มม./วัน","mm/day","মিমি/দিন"],
    ["วัน","days","দিন"],
    ["รีเฟรชอัตโนมัติทุก 30 นาทีขณะเปิดหน้านี้","automatically refreshes every 30 minutes while this page is open","এই পৃষ্ঠা খোলা থাকলে প্রতি ৩০ মিনিটে স্বয়ংক্রিয়ভাবে হালনাগাদ হয়"],
    ["กำลังเรียกพยากรณ์อากาศรายพื้นที่…","Loading local weather forecasts…","স্থানীয় আবহাওয়ার পূর্বাভাস লোড হচ্ছে…"],
    ["กราฟผลผลิตย้อนหลัง","Production history chart","উৎপাদনের পূর্ববর্তী তথ্যের চার্ট"],
    ["ส.ค.","Aug","আগস্ট"],
    ["ก.ค.","Jul","জুলাই"],
    ["มิ.ย.","Jun","জুন"],
    ["พ.ค.","May","মে"],
    ["เม.ย.","Apr","এপ্রিল"],
    ["มี.ค.","Mar","মার্চ"],
    ["ทำเครื่องหมาย","Mark complete","সম্পন্ন হিসেবে চিহ্নিত করুন"],
    ["สมัครบัญชี","Create account","অ্যাকাউন্ট তৈরি করুন"],
    ["ตรวจสอบบัญชีและสิทธิ์การใช้งาน","Checking account and access","অ্যাকাউন্ট ও প্রবেশাধিকার যাচাই করা হচ্ছে"],
    ["กำลังเชื่อมต่อระบบฟาร์ม","Connecting to farm system","খামার সিস্টেমে সংযোগ করা হচ্ছে"],
    ["พยากรณ์รายพื้นที่ 7 วัน เพื่อเตรียมดูแลบ่อปลา","7-day local forecast to help prepare pond care","পুকুরের যত্নের প্রস্তুতির জন্য ৭ দিনের স্থানীয় পূর্বাভাস"],
    ["ภาพรวมการเลี้ยงในแต่ละบ่อ","Production overview by pond","প্রতি পুকুরের চাষের সারসংক্ষেপ"],
    ["สถานะบ่อปลา","Pond status","পুকুরের অবস্থা"],
    ["กำไรต่อบ่อ","Profit per pond","প্রতি পুকুরের লাভ"],
    ["สถิติย้อนหลัง 6 เดือน","6-month history","গত ৬ মাসের পরিসংখ্যান"],
    ["ผลผลิต (กก.) รายได้ (พันบาท)","Production (kg) · Revenue (thousand BDT)","উৎপাদন (কেজি) · আয় (হাজার BDT)"],
    ["รายการเสร็จแล้ว","completed tasks","সম্পন্ন কাজ"],
    ["อัปเดตสต็อกล่าสุดวันนี้","Stock last updated today","মজুতের সর্বশেষ হালনাগাদ আজ"],
    ["รายการใกล้หมด","items running low","কমে আসছে এমন পণ্য"],
    ["ควรสั่งเพิ่ม","restock recommended","পুনরায় মজুত করুন"],
    ["ทั้งหมด","All","সব"],
    ["เพิ่มบ่อปลา","Add pond","পুকুর যোগ করুন"],
    ["จำนวนปลาโดยประมาณ","Estimated fish count","আনুমানিক মাছের সংখ্যা"],
    ["บ่อปลาทั้งหมด","Total ponds","মোট পুকুর"],
    ["อาหารคงเหลือ","Feed remaining","অবশিষ্ট খাদ্য"],
    ["ผลผลิตเดือนนี้","Production this month","এই মাসের উৎপাদন"],
    ["เพิ่มขึ้น","Increase","বৃদ্ধি"],
    ["จากเดือนก่อน","from last month","গত মাসের তুলনায়"],
    ["รวมจากยอดปลาตั้งต้นและบันทึกการตายของบ่อที่ลงทะเบียน","Total initial fish less recorded mortality for registered ponds","নিবন্ধিত পুকুরের প্রাথমিক মাছ থেকে নথিভুক্ত মৃত্যু বাদ দিয়ে মোট"],
    ["ยังไม่มีข้อมูลสต็อกอาหารที่บันทึก","No feed stock records yet","খাদ্য মজুতের কোনো রেকর্ড নেই"],
    ["รวมจากบันทึกการจับปลาเดือนนี้","Total from this month's harvest records","এই মাসের আহরণ রেকর্ডের মোট"],
    ["ยังไม่มีบ่อที่ลงทะเบียน","No ponds registered yet","এখনও কোনো পুকুর নিবন্ধিত হয়নি"],
    ["ไม่ระบุชื่อเกษตรกร","Farmer not specified","খামারির নাম দেওয়া হয়নি"],
    ["ปล่อยเริ่มต้น","initially stocked","প্রাথমিকভাবে মজুদ"],
    ['กลุ่มข้อมูลหลักของฟาร์ม','Main farm data groups','খামারের প্রধান তথ্যের বিভাগ'],['เลือกดูและบันทึกข้อมูลตาม 3 ช่วงหลักของการผลิต','View and record data across the three main stages of production','উৎপাদনের তিনটি প্রধান ধাপ অনুযায়ী তথ্য দেখুন ও সংরক্ষণ করুন'],['ด้านพันธุ์ปลา','Fingerlings','মাছের পোনা'],['ข้อมูลแหล่งลูกปลา รุ่นพันธุ์ การปล่อย และต้นทุนตั้งต้นของแต่ละบ่อ','Track fingerling source, batch, stocking and initial costs for each pond','প্রতিটি পুকুরের পোনার উৎস, ব্যাচ, মজুদ ও প্রাথমিক খরচ রাখুন'],['แหล่งซื้อ / Batch','Supplier / batch','সরবরাহকারী / ব্যাচ'],['จำนวนและน้ำหนักเริ่มต้น','Initial count and weight','প্রাথমিক সংখ্যা ও ওজন'],['ต้นทุนลูกปลา','Fingerling cost','পোনার খরচ'],['เปิดข้อมูลพันธุ์ปลา','Open fingerling records','পোনার তথ্য খুলুন'],['ด้านอาหาร','Feed','খাদ্য'],['แยกบันทึกการใช้อาหารและต้นทุนตามช่วงวัย เพื่อดูอาหารสะสมและ FCR','Track feed use and costs by growth stage to review cumulative feed and FCR','বয়সভেদে খাদ্য ব্যবহার ও খরচ লিখে মোট খাদ্য এবং FCR দেখুন'],['เปิดข้อมูลอาหาร','Open feed records','খাদ্যের তথ্য খুলুন'],['ด้านปลาเนื้อ','Grow-out fish','বড় মাছ'],['ติดตามการเติบโต สุขภาพ การตาย การจับ ผลผลิต และผลการเลี้ยงจนจบรอบ','Track growth, health, mortality, harvest and production through the full cycle','পুরো চক্রে বৃদ্ধি, স্বাস্থ্য, মৃত্যু, আহরণ ও উৎপাদন অনুসরণ করুন'],['น้ำหนัก / ADG','Weight / ADG','ওজন / ADG'],['สุขภาพ / อัตรารอด','Health / survival','স্বাস্থ্য / বেঁচে থাকার হার'],['จับขาย / ผลผลิต','Harvest / production','আহরণ / উৎপাদন'],['ระหว่างการเลี้ยง','During grow-out','চাষ চলাকালীন'],['หลังจับปลา','After harvest','আহরণের পর']
  ];
  const dict = { en: new Map(rows.map(([th,en]) => [th,en])), bn: new Map(rows.map(([th,,bn]) => [th,bn])) };
  const storageKey = 'farmdeeLanguageV1';
  let language = localStorage.getItem(storageKey) || 'th';
  const originalText = new WeakMap();
  const originalAttrs = new WeakMap();
  const sorted = Object.fromEntries(Object.entries(dict).map(([key,map]) => [key,[...map.entries()].sort((a,b)=>b[0].length-a[0].length)]));
  function translate(value) {
    if (language === 'th' || !value) return value;
    const trimmed = value.trim();
    const exact = dict[language].get(trimmed);
    if (exact) return value.replace(trimmed, exact);
    let result = value;
    for (const [th, translated] of sorted[language]) {
      const escaped = th.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      result = result.replace(new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'gu'), translated);
    }
    return result;
  }
  function translateNode(node) {
    if (!originalText.has(node)) originalText.set(node,node.nodeValue);
    const next = translate(originalText.get(node));
    if (node.nodeValue !== next) node.nodeValue = next;
  }
  function translateElement(el) {
    if (!(el instanceof Element)) return;
    for (const attr of ['placeholder','aria-label','title']) {
      if (!el.hasAttribute(attr)) continue;
      let values = originalAttrs.get(el); if (!values) { values = {}; originalAttrs.set(el,values); }
      if (!(attr in values)) values[attr] = el.getAttribute(attr);
      const next = translate(values[attr]); if (el.getAttribute(attr) !== next) el.setAttribute(attr,next);
    }
    el.childNodes.forEach(n => n.nodeType === Node.TEXT_NODE ? translateNode(n) : n.nodeType === Node.ELEMENT_NODE && translateElement(n));
  }
  function addPicker() {
    const actions = document.querySelector('.top-actions');
    if (!actions || document.getElementById('farmLanguage')) return;
    const label = document.createElement('label'); label.className = 'farm-language-label'; label.setAttribute('aria-label','Language');
    const select = document.createElement('select'); select.id='farmLanguage'; select.className='farm-language'; select.setAttribute('aria-label','Language');
    [['th','🇹🇭 ไทย'],['en','🇬🇧 English'],['bn','🇧🇩 বাংলা']].forEach(([value,name])=>{const o=document.createElement('option');o.value=value;o.textContent=name;select.append(o)});
    select.value=language; select.addEventListener('change',()=>setLanguage(select.value)); label.append(select); actions.append(label);
  }
  function setLanguage(next) {
    language = dict[next] ? next : 'th'; localStorage.setItem(storageKey,language);
    document.documentElement.lang = language === 'bn' ? 'bn-BD' : language;
    addPicker(); const select=document.getElementById('farmLanguage'); if(select) select.value=language;
    document.title = translate(originalTitle);
    translateElement(document.body);
    window.dispatchEvent(new CustomEvent('farm-language-change',{detail:{language}}));
  }
  const originalTitle = document.title;
  const mo = new MutationObserver(records => {
    for (const rec of records) {
      if (rec.type === 'characterData') translateNode(rec.target);
      for (const n of rec.addedNodes || []) if(n.nodeType===Node.TEXT_NODE) translateNode(n); else if(n.nodeType===Node.ELEMENT_NODE) translateElement(n);
    }
  });
  function init(){addPicker();translateElement(document.body);mo.observe(document.body,{subtree:true,childList:true,characterData:true});setLanguage(language);}
  window.farmI18n = { setLanguage, getLanguage:()=>language, translate };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
