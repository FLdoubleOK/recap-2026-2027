import bgmAudio from '../assets/audio/bgm.wav';
import slide1WelcomeImg from '../assets/images/slide1-welcome.jpg';
import slide2SurpriseImg from '../assets/images/slide2-surprise.jpg';
import memoryCafeImg from '../assets/images/memory-cafe.jpg';
import memoryPicnicImg from '../assets/images/memory-picnic.jpg';
import memorySparklersImg from '../assets/images/memory-sparklers.jpg';
import memoryTwilightImg from '../assets/images/memory-twilight.jpg';
import slide5AnniversaryImg from '../assets/images/slide5-anniversary.jpg';
import slide6DinnerVenueImg from '../assets/images/slide6-dinner-venue.jpg';

/**
 * Central configuration for the "Recap 2026 -> New Year 2027" romantic web app.
 * แก้ไขรหัสผ่าน ลิงก์รูปภาพ วิดีโอ เพลง และข้อความทั้งหมดได้ที่ไฟล์นี้ไฟล์เดียวครับ
 * สามารถแทนที่ตัวแปรรูปด้วย URL รูปของคุณ (เช่น 'https://...') ได้ทันที
 */

export const RECAP_CONFIG = {
  // รหัสผ่าน 6 หลัก (วันเดือนปี เช่น DDMMYY) - ค่าเริ่มต้นคือ '000000'
  passcode: '000000',
  passcodeHint: 'DD • MM • YY (default: 000000)',

  // เสียงพื้นหลัง (สามารถเปลี่ยนเป็นลิงก์ MP3 หรือวางไฟล์ใน src/assets/audio/ ได้เลย)
  audioUrl: bgmAudio,

  // วิดีโอที่ต้องการ preload ล่วงหน้า (หากมีไฟล์วิดีโอใส่ path หรือ URL ในอาเรย์นี้ได้)
  videosToPreload: [],

  // สไลด์ 1 - บทนำ
  slide1: {
    eyebrow: 'RECAP 2026 • NEW YEAR 2027',
    image: slide1WelcomeImg, // เปลี่ยนเป็น URL รูปของคุณได้เลย
    imageAlt: 'Soft morning coffee and pink peonies for our 2026 recap',
    message: 'Halo babe, welcome to our world!!',
    subtext: 'รวมเรื่องราวน่ารักๆ ตลอดปี 2026 ของเราสองคน ก่อนก้าวเข้าสู่ปี 2027 ไปด้วยกัน',
    nextLabel: 'ถัดไป',
  },

  // สไลด์ 2 - บทนำ 2
  slide2: {
    eyebrow: 'A LITTLE SURPRISE',
    image: slide2SurpriseImg, // เปลี่ยนเป็น URL รูปของคุณได้เลย
    imageAlt: 'Cream keepsake envelope tied with a blush silk ribbon',
    message: 'Are you ready for a special thing?',
    subtext: 'หยิบความทรงจำดีๆ ตลอดปีนี้มาเปิดดูทีละหน้าด้วยกันนะ',
    nextLabel: 'พร้อมแล้ว',
  },

  // สไลด์ 3 - ความทรงจำ (Timeline สลับซ้าย-ขวา)
  slide3: {
    eyebrow: 'OUR 2026 TIMELINE',
    title: 'Our Little Memories',
    subtitle: 'ทุกช่วงเวลาที่ทำให้ปี 2026 พิเศษกว่าปีไหนๆ',
    memories: [
      {
        id: 'first-meet',
        date: '14 FEB 2026',
        badge: 'Chapter 01',
        title: 'เจอกันครั้งแรก',
        description:
          'วันธรรมดาที่กลายเป็นวันพิเศษ แค่รอยยิ้มแรกกับกาแฟคนละแก้ว ก็ทำให้รู้เลยว่าปีนี้จะไม่เหมือนเดิมอีกต่อไป',
        image: memoryCafeImg,
        imageAlt: 'Two strawberry iced lattes and a mini pink cake at a sunlit cafe',
      },
      {
        id: 'our-trip',
        date: '18 JUL 2026',
        badge: 'Chapter 02',
        title: 'ทริปเที่ยวด้วยกัน',
        description:
          'ปิกนิกกลางแสงเย็น ถ่ายรูปฟิล์มเก็บไว้เต็มม้วน หัวเราะกันจนลืมเวลา เป็นทริปที่อยากย้อนกลับไปซ้ำอีกหลายๆ รอบ',
        image: memoryPicnicImg,
        imageAlt: 'Pink floral picnic blanket with strawberries and vintage film camera at golden hour',
      },
      {
        id: 'became-official',
        date: '24 OCT 2026',
        badge: 'Chapter 03',
        title: 'วันที่ขอเป็นแฟน',
        description:
          'แสงไฟเย็นริมทะเลกับคำถามที่ตั้งใจเก็บไว้นานที่สุด ขอบคุณที่ตอบตกลงและยอมเดินข้างกันตั้งแต่วันนั้นนะ',
        image: memorySparklersImg,
        imageAlt: 'Holding sparklers together by the sea at pastel sunset',
      },
    ],
    nextLabel: 'ถัดไป',
    modal: {
      title: 'พร้อมจะสร้างความทรงจำในปี 2027 ต่อด้วยกันไหม?',
      subtitle: 'ยังมีอีกหลายที่ที่อยากไป และอีกหลายเรื่องราวที่อยากเล่าให้เธอฟังนะ',
      yesLabel: 'ไปต่อด้วยกันเลย',
      noLabel: 'ไม่ไป',
      teaseMessages: [
        'เอ๊ะ ปุ่มไม่ไปขยับหนีเฉยเลย~',
        'กดไม่ทันหรอกนะ กด "ไปต่อด้วยกันเลย" ดีกว่า!',
        'ใจแข็งจัง ปุ่มหนีไปมุมอื่นแล้วนะ',
        'ไม่มีทางให้กดไม่ไปหรอก แบร่!',
      ],
    },
  },

  // สไลด์ 4 - ความซาบซึ้งใจ (Gallery Grid 6x3 = 18 รูป)
  slide4: {
    eyebrow: 'APPRECIATION • 2026',
    title: 'Thank you for this year, babe',
    message: 'Thank you, for every thing in this year. You made me special',
    subNote: 'ขอบคุณที่อยู่ข้างกันในทุกวันธรรมดาและทุกวันสำคัญ เธอคือของขวัญที่ดีที่สุดของปี 2026 เลยนะ',
    nextLabel: 'ถัดไป',
    // แกลเลอรี่ 18 ช่อง (Grid 6x3 บนจอ Desktop/iPad และ 3x6 บนมือถือ)
    // เปลี่ยน URL รูปแต่ละช่องเป็นรูปคู่ของคุณได้เลยครับ
    galleryPhotos: [
      { id: 1, src: slide1WelcomeImg, caption: 'Morning Coffee' },
      { id: 2, src: memoryCafeImg, caption: 'Sweet Date' },
      { id: 3, src: memoryPicnicImg, caption: 'Golden Picnic' },
      { id: 4, src: memorySparklersImg, caption: 'Seaside Glow' },
      { id: 5, src: memoryTwilightImg, caption: 'Matcha Dusk' },
      { id: 6, src: slide2SurpriseImg, caption: 'Little Letter' },
      { id: 7, src: slide5AnniversaryImg, caption: 'Pink Fireworks' },
      { id: 8, src: memoryPicnicImg, caption: 'Film Roll #08' },
      { id: 9, src: memoryCafeImg, caption: 'Tiny Cake' },
      { id: 10, src: memoryTwilightImg, caption: 'Fairy Lights' },
      { id: 11, src: slide1WelcomeImg, caption: 'Peony Bloom' },
      { id: 12, src: memorySparklersImg, caption: 'Warm Hands' },
      { id: 13, src: slide2SurpriseImg, caption: 'Silk Ribbon' },
      { id: 14, src: memoryCafeImg, caption: 'Weekend Vibe' },
      { id: 15, src: slide5AnniversaryImg, caption: 'Countdown Sky' },
      { id: 16, src: memoryTwilightImg, caption: 'Cozy Window' },
      { id: 17, src: memoryPicnicImg, caption: 'Strawberries' },
      { id: 18, src: memorySparklersImg, caption: 'Forever 2027' },
    ],
  },

  // สไลด์ 5 - วันครบรอบ + New Year 2027 Celebration
  slide5: {
    eyebrow: 'CELEBRATING US • 2026 → 2027',
    title: 'Happy Anniversary my love',
    image: slide5AnniversaryImg, // เปลี่ยนเป็น URL รูปของคุณได้เลย
    imageAlt: 'Pastel pink and gold New Year fireworks reflected on calm water',
    message: 'I love you',
    subtext: 'สวัสดีปีใหม่ 2027 และสุขสันต์วันครบรอบของเรา ขอให้ทุกปีต่อจากนี้มีเธออยู่ข้างๆ แบบนี้ตลอดไป',
    ctaLabel: "Let's go for out Dinner",
  },

  // สไลด์ 6 - คำเชิญทานมื้อค่ำสุดพรีเมียม
  slide6: {
    eyebrow: 'NEW YEAR’S EVE RESERVATION',
    title: 'An Intimate Dinner for Two',
    subtitle:
      'คืนส่งท้ายปี 2026 ต้อนรับปี 2027 นี้ ขอจองเวลาของเธอไว้สำหรับมื้อค่ำสุดพิเศษใต้แสงเทียนและวิวเมืองด้วยกันนะ',
    details: [
      { label: 'Date', value: '31 December 2026' },
      { label: 'Time', value: '19:30 น. — Midnight' },
      { label: 'Dress Code', value: 'Evening Chic' },
    ],
    yesLabel: 'ตกลง ไปกันเลย',
    noLabel: 'ปฏิเสธ',
    venue: {
      name: 'Skyline Rose Rooftop Dining',
      location: '58th Floor • Chao Phraya River View, Bangkok',
      note: 'โต๊ะริมระเบียงพร้อมวิวพลุปีใหม่ 2027 จองไว้เรียบร้อยแล้ว เตรียมตัวสวยๆ รอได้เลยนะที่รัก',
      image: slide6DinnerVenueImg, // เปลี่ยนเป็น URL รูปสถานที่จริงได้เลย
      imageAlt: 'Candlelit luxury rooftop restaurant table overlooking city lights at twilight',
    },
  },
};

/**
 * รวมรายการรูปภาพทั้งหมดเพื่อใช้ใน GlobalLoader
 */
export function getAllImageUrls() {
  const urls = [
    RECAP_CONFIG.slide1.image,
    RECAP_CONFIG.slide2.image,
    ...RECAP_CONFIG.slide3.memories.map((m) => m.image),
    ...RECAP_CONFIG.slide4.galleryPhotos.map((p) => p.src),
    RECAP_CONFIG.slide5.image,
    RECAP_CONFIG.slide6.venue.image,
  ];
  return Array.from(new Set(urls.filter(Boolean)));
}
