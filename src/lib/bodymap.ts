/** Treatment lists taken from Dr. Lochemes' website review form (PDF). Only items he marked "Feature". */
export interface Group { title: string; items: string[] }
export interface Area {
  id: string;
  name: string;
  tagline: string;
  /** pin position in % of the image */
  x: number;
  y: number;
  href: string;
  groups: Group[];
}

export const bodyAreas: Area[] = [
  {
    id: 'shoulder', name: 'Shoulder', tagline: 'From rotator cuff tears to frozen shoulder, restore overhead strength.',
    x: 35.8, y: 22.8, href: '/services/shoulder',
    groups: [
      { title: 'Evaluation & office care', items: ['Rotator cuff tears and tendinitis', 'Frozen shoulder (adhesive capsulitis)', 'Shoulder instability and dislocations', 'Labral tears and throwing injuries', 'Shoulder arthritis and AC joint pain', 'Bursitis and impingement', 'Shoulder joint injection', 'Subacromial bursa injection', 'AC joint injection', 'Biceps tendon sheath injection', 'Shoulder joint aspiration'] },
      { title: 'Arthroscopy & tendon surgery', items: ['Shoulder arthroscopy', 'Arthroscopic rotator cuff repair', 'Revision rotator cuff repair', 'Biceps tenodesis', 'Biceps tenotomy', 'SLAP tear repair', 'Bankart repair for instability', 'Posterior labral repair', 'Capsular tightening for instability', 'Capsular release for frozen shoulder', 'Subacromial decompression and acromioplasty', 'Distal clavicle excision (Mumford)', 'Loose body removal', 'Calcific deposit removal'] },
      { title: 'Other procedures', items: ['Manipulation under anesthesia for stiffness', 'AC joint reconstruction', 'Collarbone fracture fixation', 'Upper arm fracture fixation near the shoulder', 'Anatomic total shoulder replacement', 'Reverse shoulder replacement'] },
    ],
  },
  {
    id: 'hip', name: 'Hip', tagline: 'Relief for hip, groin and outer-hip pain, so you can move comfortably.',
    x: 56.8, y: 46.8, href: '/services/hip',
    groups: [
      { title: 'Evaluation & nonsurgical care', items: ['Hip arthritis', 'Outer hip pain and trochanteric bursitis', 'Gluteal tendon injuries', 'Hip labral tears', 'Hip impingement (FAI)', 'Snapping hip', 'Hip flexor and groin strains', 'Proximal hamstring injuries', 'Hip stress fracture evaluation', 'Hip rehabilitation and activity modification', 'Hip replacement second opinions'] },
      { title: 'Office procedures', items: ['Ultrasound-guided hip joint injection', 'Diagnostic anesthetic hip injection', 'Trochanteric bursa injection', 'Iliopsoas bursa injection', 'Image-guided hip aspiration'] },
      { title: 'Surgical care', items: ['Hip arthroscopy', 'Hip labral repair', 'Hip labral reconstruction', 'Bone reshaping for hip impingement', 'Loose body removal', 'Gluteus medius or minimus tendon repair', 'Endoscopic bursectomy', 'Proximal hamstring tendon repair', 'Hip fracture fixation', 'Partial hip replacement for fracture', 'Total hip replacement', 'Revision hip replacement'] },
    ],
  },
  {
    id: 'knee', name: 'Knee', tagline: 'Advanced repair and recovery for sports injuries and everyday knee pain.',
    x: 57.6, y: 64.8, href: '/services/knee',
    groups: [
      { title: 'Evaluation & office care', items: ['Meniscus tears', 'ACL and other ligament injuries', 'Kneecap pain and instability', 'Knee arthritis', "Baker's cysts", 'Knee aspiration for swelling', 'Cortisone injections', 'Hyaluronic acid (gel) injections', 'Platelet-rich plasma (PRP) injections', 'Ultrasound-guided knee injections', 'Unloader and functional knee braces'] },
      { title: 'Arthroscopy & cartilage procedures', items: ['Knee arthroscopy', 'Meniscus repair', 'Partial meniscectomy', 'Meniscus root repair', 'Cartilage smoothing (chondroplasty)', 'Microfracture for focal cartilage defects', 'Cartilage and bone grafting (OATS or allograft)', 'Loose body removal', 'Plica excision', 'Synovectomy', 'Scar tissue release'] },
      { title: 'Ligament, tendon & bone surgery', items: ['ACL reconstruction', 'Revision ACL reconstruction', 'PCL reconstruction', 'MCL repair or reconstruction', 'Lateral ligament reconstruction', 'MPFL reconstruction for kneecap instability', 'Patellar tendon repair', 'Quadriceps tendon repair', 'Kneecap fracture fixation', 'Tibial plateau fracture fixation', 'High tibial osteotomy', 'Partial knee replacement', 'Total knee replacement'] },
    ],
  },
  {
    id: 'ankle', name: 'Ankle', tagline: 'Sprains, tendon injuries and fractures treated with a return-to-activity plan.',
    x: 57.2, y: 86.8, href: '/services/ankle',
    groups: [
      { title: 'Evaluation & office care', items: ['Ankle sprains and recurrent instability', 'High ankle sprains', 'Achilles tendinopathy and rupture', 'Peroneal tendon injuries', 'Ankle arthritis', 'Ankle impingement', 'Cartilage injuries of the talus', 'Stress fractures', 'Walking boots and ankle braces', 'Closed fracture reduction and casting', 'Ankle joint injection', 'Ankle joint aspiration'] },
      { title: 'Tendon & ligament procedures', items: ['Achilles tendon rupture repair', 'Chronic Achilles reconstruction', 'Insertional Achilles debridement and reattachment', 'Haglund deformity correction', 'Gastrocnemius recession for calf tightness', 'Peroneal tendon repair', 'Peroneal tendon stabilization', 'Lateral ligament repair (Broström)', 'Ankle ligament reconstruction with graft', 'Syndesmosis fixation', 'Deltoid ligament repair'] },
      { title: 'Joint & fracture surgery', items: ['Ankle arthroscopy', 'Bone spur removal for impingement', 'Loose body removal', 'Talar cartilage debridement and microfracture', 'Ankle fracture fixation (ORIF)', 'Talus fracture fixation', 'Ankle fusion', 'Total ankle replacement', 'Hardware removal'] },
    ],
  },
];

const added: Area[] = [
  {
    id: 'neck', name: 'Neck', tagline: 'Evaluation and care for neck pain, stiffness and arm symptoms.',
    x: 50, y: 18, href: '/services/neck',
    groups: [
      { title: 'Evaluation & office care', items: ['Neck pain and stiffness', 'Cervical strains and whiplash', 'Pinched nerves (cervical radiculopathy)', 'Neck arthritis (cervical spondylosis)', 'Herniated cervical disc', 'Numbness and tingling in the arms', 'Posture and ergonomic review', 'Physical therapy for neck pain'] },
      { title: 'Procedures & referral', items: ['Trigger point injections', 'Epidural steroid injection referral', 'Surgical consultation and second opinions'] },
    ],
  },
  {
    id: 'elbow', name: 'Elbow', tagline: 'Tennis elbow, tendon tears and nerve problems, treated and rehabilitated.',
    x: 31.4, y: 35, href: '/services/elbow',
    groups: [
      { title: 'Evaluation & office care', items: ['Tennis elbow (lateral epicondylitis)', "Golfer's elbow (medial epicondylitis)", 'Elbow bursitis', 'Elbow arthritis', 'Ulnar nerve entrapment (cubital tunnel)', 'Elbow instability and dislocations', 'Elbow joint injection', 'Bracing and splinting'] },
      { title: 'Surgical care', items: ['Elbow arthroscopy', 'Distal biceps tendon repair', 'Triceps tendon repair', 'Ulnar nerve release or transposition', 'Tennis elbow release', 'Elbow fracture fixation', 'Ulnar collateral ligament reconstruction'] },
    ],
  },
  {
    id: 'hand', name: 'Wrist & Hand', tagline: 'Care for wrist sprains, fractures, nerve compression and hand pain.',
    x: 25.2, y: 46.7, href: '/services/wrist-hand',
    groups: [
      { title: 'Evaluation & office care', items: ['Carpal tunnel syndrome', 'Wrist sprains and tendonitis', 'Wrist and hand fractures', 'Trigger finger', 'De Quervain tenosynovitis', 'Thumb arthritis', 'Ganglion cysts', "Dupuytren's contracture", 'Wrist and hand injections', 'Splinting and casting'] },
      { title: 'Surgical care', items: ['Carpal tunnel release', 'Trigger finger release', 'Wrist arthroscopy', 'Wrist and hand fracture fixation', 'Ganglion cyst excision', 'Thumb arthritis surgery'] },
    ],
  },
  {
    id: 'spine', name: 'Back & Spine', tagline: 'Relief for back pain, sciatica and spine injuries, starting with nonsurgical care.',
    x: 50, y: 37.4, href: '/services/back-spine',
    groups: [
      { title: 'Evaluation & office care', items: ['Low back pain', 'Sciatica and pinched nerves', 'Herniated disc', 'Spinal stenosis', 'Back strains and sprains', 'Spine arthritis', 'Compression fractures', 'Physical therapy and core strengthening'] },
      { title: 'Procedures & referral', items: ['Epidural steroid injection referral', 'Facet joint injection referral', 'Surgical consultation and second opinions'] },
    ],
  },
  {
    id: 'foot', name: 'Foot', tagline: 'Heel, arch, toe and forefoot problems, from orthotics to surgery.',
    x: 39.5, y: 90, href: '/services/foot',
    groups: [
      { title: 'Evaluation & office care', items: ['Plantar fasciitis and heel pain', 'Bunions and hammertoes', 'Big toe arthritis (hallux rigidus)', "Morton's neuroma", 'Ball-of-foot pain (metatarsalgia)', 'Flatfoot and posterior tibial tendon problems', 'Midfoot arthritis', 'Foot stress fractures', 'Orthotics and shoe modifications', 'Foot joint injections', 'Neuroma injections'] },
      { title: 'Forefoot procedures', items: ['Bunion correction with osteotomy', 'Lapidus bunion correction', 'Hammertoe correction', 'Big toe bone spur removal (cheilectomy)', 'Big toe joint fusion', "Morton's neuroma excision", 'Plantar plate repair', 'Metatarsal osteotomy'] },
      { title: 'Midfoot, heel & fracture procedures', items: ['Plantar fascia release', 'Flatfoot reconstruction', 'Posterior tibial tendon reconstruction', 'Heel bone realignment (calcaneal osteotomy)', 'Subtalar fusion', 'Midfoot fusion', 'Lisfranc injury fixation', 'Fifth metatarsal (Jones) fracture fixation', 'Heel bone fracture fixation', 'Tarsal tunnel release', 'Tarsal coalition resection'] },
    ],
  },
];

const order = ['neck', 'shoulder', 'elbow', 'spine', 'hand', 'hip', 'knee', 'ankle', 'foot'];
export const allAreas: Area[] = [...bodyAreas, ...added].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
