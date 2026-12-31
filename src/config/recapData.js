import bgmAudio from '../assets/audio/bgm.wav';
import slide1WelcomeImg from '../assets/images/slide1-welcome.jpg';
import slide2SurpriseImg from '../assets/images/slide2-surprise.jpg';
import memoryCafeImg from '../assets/images/memory-cafe.jpg';
import memoryPicnicImg from '../assets/images/memory-picnic.jpg';
import memorySparklersImg from '../assets/images/memory-sparklers.jpg';
import memoryTwilightImg from '../assets/images/memory-twilight.jpg';
import slide5AnniversaryImg from '../assets/images/slide5-anniversary.jpg';
import chapter01Img from '../assets/images/Chapter 01.jpg';
import chapter02Img from '../assets/images/Chapter 02.jpg';
import chapter03Img from '../assets/images/Chapter 03.jpg';
import haidilaoBuffetImg from '../assets/images/haidilao-buffet.jpg';
import img0062 from '../assets/images/gallery/IMG_0062.jpg';
import img0107 from '../assets/images/gallery/IMG_0107.jpg';
import img0393 from '../assets/images/gallery/IMG_0393.jpg';
import img0405 from '../assets/images/gallery/IMG_0405.jpg';
import img0426 from '../assets/images/gallery/IMG_0426.jpg';
import img0438 from '../assets/images/gallery/IMG_0438.jpg';
import img0702 from '../assets/images/gallery/IMG_0702.jpg';
import img0873 from '../assets/images/gallery/IMG2.jpg';
import img6096 from '../assets/images/gallery/IMG3.jpg';
import img9355 from '../assets/images/gallery/IMG_9355.jpg';
import img9525 from '../assets/images/gallery/IMG_9525.jpg';
import img9532 from '../assets/images/gallery/IMG_9532.jpg';
import img9844 from '../assets/images/gallery/IMG_9844.jpg';
import img9982 from '../assets/images/gallery/IMG_9982.jpg';

/**
 * Central configuration for the "Recap 2026 -> New Year 2027" romantic web app.
 * แก้ไขรหัสผ่าน ลิงก์รูปภาพ วิดีโอ เพลง และข้อความทั้งหมดได้ที่ไฟล์นี้ไฟล์เดียวครับ
 * สามารถแทนที่ตัวแปรรูปด้วย URL รูปของคุณ (เช่น 'https://...') ได้ทันที
 */

export const RECAP_CONFIG = {
  // รหัสผ่าน 6 หลัก (วันเดือนปี DDMMYY)
  passcode: '190224',
  passcodeHint: 'วันพิเศษของเรา DD • MM • YY',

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
        date: '03 JAN 2024',
        badge: 'Chapter 01',
        title: 'เจอกันครั้งแรก',
        description:
          'วันธรรมดาที่กลายเป็นวันพิเศษ แค่รอยยิ้มแรกกับการนั่งรถไฟฟ้าด้วยกัน ก็ทำให้รู้เลยว่าปีนี้จะไม่เหมือนเดิมอีกต่อไป',
        image: chapter01Img,
        imageAlt: 'Chapter 01 — เจอกันครั้งแรก',
      },
      {
        id: 'our-trip',
        date: '15 JUL 2024',
        badge: 'Chapter 02',
        title: 'ทริปเที่ยวแรกด้วยกัน',
        description:
          'กลับไปจุดเริ่มต้มที่เจอกันครั้งแรกในสถานะใหม่ มีทั้งหัวเราะกันจนลืมเวลา เป็นทริปที่อยากย้อนกลับไปซ้ำอีกหลายๆ รอบ',
        image: chapter02Img,
        imageAlt: 'Chapter 02 — ทริปเที่ยวแรกด้วยกัน',
      },
      {
        id: 'became-official',
        date: '19 FEB 2024',
        badge: 'Chapter 03',
        title: 'วันที่ขอเป็นแฟน',
        description:
          'คำถามที่ตั้งใจเก็บไว้นานที่สุด ขอบคุณที่ตอบตกลงและยอมเดินข้างกันตั้งแต่วันนั้นนะ',
        image: chapter03Img,
        imageAlt: 'Chapter 03 — วันที่ขอเป็นแฟน',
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

  // สไลด์ 4 - ความซาบซึ้งใจ (Gallery Grid 7x2 = 14 รูป)
  slide4: {
    eyebrow: 'APPRECIATION • 2026',
    title: 'Thank you for this year, babe',
    message: 'Thank you, for every thing in this year. You made me special',
    subNote: 'ขอบคุณที่อยู่ข้างกันในทุกวันธรรมดาและทุกวันสำคัญ เธอคือของขวัญที่ดีที่สุดของปี 2026 เลยนะ',
    nextLabel: 'ถัดไป',
    // แกลเลอรี่ 14 รูปจากไฟล์ IMG* (Grid 7x2 บนจอ Desktop/iPad และ 2x7 บนมือถือ)
    galleryPhotos: [
      { id: 1, src: img0062, caption: 'จุ่มแรกในชีวิต รับทราบ' },
      { id: 2, src: img0107, caption: 'งานรับทราบบบบ 2026' },
      { id: 3, src: img0393, caption: 'ดอยหลวงเชียงดาว 2026' },
      { id: 4, src: img0405, caption: 'ขี้แอคได้ใคร' },
      { id: 5, src: img0426, caption: 'The Sun & My love' },
      { id: 6, src: img0438, caption: 'ลิงภูเขา' },
      { id: 7, src: img0702, caption: 'ปลาเผา I loverrr' },
      { id: 8, src: img0873, caption: 'Khao Lom Muak Peak' },
      { id: 9, src: img6096, caption: 'Beach Sunset Smile' },
      { id: 10, src: img9355, caption: 'รองเท้าใหม่ค ใส่ครั้งแรก' },
      { id: 11, src: img9525, caption: 'ขอบคุณนะ' },
      { id: 12, src: img9532, caption: 'ทำให้รู้จักหม่าล่าาาาาา' },
      { id: 13, src: img9844, caption: 'อร่อย มากก 2026' },
      { id: 14, src: img9982, caption: 'หม่าล่า Lover' },
    ],
  },

  // สไลด์ 5 - วันครบรอบ + New Year 2027 Celebration
  slide5: {
    eyebrow: 'CELEBRATING US • 2026 → 2027',
    title: 'Happy new year 2027',
    image: slide5AnniversaryImg, // เปลี่ยนเป็น URL รูปของคุณได้เลย
    imageAlt: 'Pastel pink and gold New Year fireworks reflected on calm water',
    message: 'I love you',
    subtext: 'สวัสดีปีใหม่ 2027 ขอให้ทุกปีต่อจากนี้มีเธออยู่ข้างๆ แบบนี้ตลอดไปนะ',
    ctaLabel: "Let's go for out Dinner",
  },

  // สไลด์ 6 - คำเชิญทานมื้อค่ำสุดพรีเมียม
  slide6: {
    eyebrow: 'DINNER RESERVATION • 16 JAN 2026',
    title: 'Dinner at Haidilao Buffet',
    subtitle:
      'ขอจองเวลาของเธอไว้สำหรับมื้อค่ำหม้อไฟสุดพิเศษด้วยกันในวันที่ 16 มกราคม 2026 นี้นะ',
    details: [
      { label: 'Date', value: '16 January 2026' },
      { label: 'Time', value: '19:30 น.' },
      { label: 'Dress Code', value: 'Smart Casual' },
    ],
    yesLabel: 'ตกลง ไปกันเลย',
    noLabel: 'ปฏิเสธ',
    venue: {
      name: 'Haidilao Buffet',
      location: 'Central Rama 3 • 5th Floor, Bangkok',
      note: 'เตรียมตัวไปอิ่มอร่อยกับหม้อไฟร้อนๆ ที่ Haidilao Buffet เซ็นทรัลพระราม 3 ด้วยกันนะ วันที่ 16 มกราคม 2026 เจอกันครับ',
      image: haidilaoBuffetImg, // เปลี่ยนเป็น URL รูปสถานที่จริงได้เลย
      imageAlt: 'Warm candlelit Chinese hotpot dinner for two with four-grid broth pot, sliced wagyu beef, shrimp, vegetables, and dipping sauces',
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
