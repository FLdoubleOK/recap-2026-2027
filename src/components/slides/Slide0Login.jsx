import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import { RECAP_CONFIG } from '../../config/recapData';

const PIN_LENGTH = 6;

export default function Slide0Login({ onUnlock }) {
  const [digits, setDigits] = useState(Array(PIN_LENGTH).fill(''));
  const [errorMsg, setErrorMsg] = useState('');
  const [shaking, setShaking] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const verifyPin = (pinString) => {
    if (pinString.length < PIN_LENGTH) {
      setErrorMsg('กรอกรหัสผ่านให้ครบ 6 หลักก่อนนะ (DDMMYY)');
      setShaking(true);
      setTimeout(() => setShaking(false), 450);
      return;
    }

    if (pinString === RECAP_CONFIG.passcode) {
      setErrorMsg('');
      setUnlocked(true);
      setTimeout(() => {
        onUnlock();
      }, 360);
    } else {
      setErrorMsg('รหัสยังไม่ถูกน้า ลองนึกวันพิเศษของเราดูอีกที (ค่าเริ่มต้น 000000)');
      setShaking(true);
      setDigits(Array(PIN_LENGTH).fill(''));
      setTimeout(() => {
        setShaking(false);
        inputRefs.current[0]?.focus();
      }, 450);
    }
  };

  const handleChange = (index, rawValue) => {
    const clean = rawValue.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }

    // Handle pasting or typing multiple digits
    const next = [...digits];
    clean.split('').forEach((char, offset) => {
      const targetIdx = index + offset;
      if (targetIdx < PIN_LENGTH) {
        next[targetIdx] = char;
      }
    });
    setDigits(next);
    setErrorMsg('');

    const nextFocus = Math.min(index + clean.length, PIN_LENGTH - 1);
    inputRefs.current[nextFocus]?.focus();
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      event.preventDefault();
      const next = [...digits];
      next[index - 1] = '';
      setDigits(next);
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowRight' && index < PIN_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, PIN_LENGTH);
    if (!pasted) return;
    const next = Array(PIN_LENGTH).fill('');
    pasted.split('').forEach((ch, idx) => {
      next[idx] = ch;
    });
    setDigits(next);
    setErrorMsg('');
    const focusIdx = Math.min(pasted.length, PIN_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    verifyPin(digits.join(''));
  };

  return (
    <section className="glass-card login-card" aria-labelledby="login-heading">
      <div className="login-badge-icon" aria-hidden="true">
        <Heart size={28} fill="currentColor" strokeWidth={1.6} />
      </div>

      <p className="slide-eyebrow">PRIVATE ACCESS • 2026 → 2027</p>
      <h1 id="login-heading" className="slide-heading">
        Enter our password
      </h1>
      <p className="slide-subtitle">
        ใส่รหัสผ่านวันเดือนปีของเรา 6 หลัก เพื่อเปิดกล่องความทรงจำปี 2026
      </p>

      <form className="pin-form" onSubmit={handleSubmit} noValidate>
        <div
          className={`pin-grid ${shaking ? 'pin-grid--shake' : ''}`}
          role="group"
          aria-label="รหัสผ่าน 6 หลัก"
          onPaste={handlePaste}
        >
          {digits.map((digit, index) => (
            <input
              key={index}
              id={`pin-digit-${index + 1}`}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              autoComplete="one-time-code"
              maxLength={6}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              aria-label={`รหัสหลักที่ ${index + 1}`}
              className={`pin-box ${digit ? 'pin-box--filled' : ''}`}
              placeholder="•"
            />
          ))}
        </div>

        <p className="pin-hint">Hint: {RECAP_CONFIG.passcodeHint}</p>

        <p className="pin-error" role="alert" aria-live="assertive">
          {errorMsg}
        </p>

        <button
          id="login-submit-btn"
          type="submit"
          className="lock-submit-btn"
          aria-label="ปลดล็อกเข้าสู่โลกของเรา"
        >
          <span className="lock-submit-btn__emoji" aria-hidden="true">
            {unlocked ? '🔓' : '🔑'}
          </span>
          <span>{unlocked ? 'Unlocked!' : 'Unlock'}</span>
        </button>
      </form>
    </section>
  );
}
