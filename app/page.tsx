"use client"

import { useState, useEffect } from "react"

export default function RomanticApology() {
  const [bouquetComplete, setBouquetComplete] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setBouquetComplete(true)
    }, 6000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Arka plan parıltıları */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="sparkle sparkle-1"></div>
        <div className="sparkle sparkle-2"></div>
        <div className="sparkle sparkle-3"></div>
        <div className="sparkle sparkle-4"></div>
        <div className="sparkle sparkle-5"></div>
      </div>

      {/* Çiçek Buketi */}
      <div className="bouquet-container relative z-10">
        {/* Sap ve yapraklar */}
        <div className="stems">
          <div className="stem stem-1"></div>
          <div className="stem stem-2"></div>
          <div className="stem stem-3"></div>
          <div className="stem stem-4"></div>
          <div className="stem stem-5"></div>

          <div className="leaf leaf-1"></div>
          <div className="leaf leaf-2"></div>
          <div className="leaf leaf-3"></div>
          <div className="leaf leaf-4"></div>
        </div>

        {/* Çiçekler - Güller */}
        <div className="flowers">
          {/* Merkez büyük gül */}
          <div className="rose rose-center">
            <div className="rose-petals">
              <div className="petal petal-1"></div>
              <div className="petal petal-2"></div>
              <div className="petal petal-3"></div>
              <div className="petal petal-4"></div>
              <div className="petal petal-5"></div>
              <div className="petal petal-6"></div>
            </div>
            <div className="rose-center-dot"></div>
          </div>

          {/* Sol üst pembe gül */}
          <div className="rose rose-left">
            <div className="rose-petals">
              <div className="petal petal-1"></div>
              <div className="petal petal-2"></div>
              <div className="petal petal-3"></div>
              <div className="petal petal-4"></div>
              <div className="petal petal-5"></div>
            </div>
            <div className="rose-center-dot"></div>
          </div>

          {/* Sağ üst şeftali gül */}
          <div className="rose rose-right">
            <div className="rose-petals">
              <div className="petal petal-1"></div>
              <div className="petal petal-2"></div>
              <div className="petal petal-3"></div>
              <div className="petal petal-4"></div>
              <div className="petal petal-5"></div>
            </div>
            <div className="rose-center-dot"></div>
          </div>

          {/* Sol alt lavanta gül */}
          <div className="rose rose-bottom-left">
            <div className="rose-petals">
              <div className="petal petal-1"></div>
              <div className="petal petal-2"></div>
              <div className="petal petal-3"></div>
              <div className="petal petal-4"></div>
              <div className="petal petal-5"></div>
            </div>
            <div className="rose-center-dot"></div>
          </div>

          {/* Sağ alt altın gül */}
          <div className="rose rose-bottom-right">
            <div className="rose-petals">
              <div className="petal petal-1"></div>
              <div className="petal petal-2"></div>
              <div className="petal petal-3"></div>
              <div className="petal petal-4"></div>
              <div className="petal petal-5"></div>
            </div>
            <div className="rose-center-dot"></div>
          </div>
        </div>

        {/* Kurdele */}
        <div className="ribbon">
          <div className="ribbon-left"></div>
          <div className="ribbon-right"></div>
          <div className="ribbon-knot"></div>
        </div>
      </div>

      {/* Mektup */}
      {bouquetComplete && (
        <div
          className={`letter-container ${letterOpen ? "open" : ""}`}
          onClick={() => !letterOpen && setLetterOpen(true)}
        >
          <div className="envelope">
            <div className="envelope-flap"></div>
            <div className="envelope-body"></div>
          </div>

          <div className="letter-paper">
            <div className="letter-content">
              <h1 className="letter-title font-serif">Canım Aşkım,</h1>
              <div className="letter-text">
                <p>
                  Sana verdiğim acılar için içtenlikle özür dilerim. Biliyorum ki sözlerim bazen seni incitti,
                  davranışlarım kalbini kırdı.
                </p>
                <p>
                  Sen benim hayatımın en değerli hazinesin, en parlak yıldızımsın. Sensiz geçen her an eksik, her gülüş
                  yarım kalıyor.
                </p>
                <p>
                  Bu çiçekler, sana olan sevgimin ve pişmanlığımın küçük bir ifadesi. Her yaprak, seni ne kadar çok
                  sevdiğimi; her gül, sana olan bağlılığımı temsil ediyor.
                </p>
                <p>
                  Lütfen beni affet. Seni daha mutlu etmek, gülümsemeni görmek için elimden geleni yapacağıma söz
                  veriyorum.
                </p>
                <p className="letter-signature">
                  Sonsuz sevgiyle,
                  <br />
                  <span className="signature-name">Senin için her şeyi yapacak olan...</span>
                </p>
              </div>
              <div className="letter-hearts">
                <span>♥</span>
                <span>♥</span>
                <span>♥</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        /* Parıltı animasyonları */
        .sparkle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: #d4a574;
          border-radius: 50%;
          animation: sparkleFloat 3s infinite ease-in-out;
          box-shadow: 0 0 10px #d4a574;
        }

        .sparkle-1 { top: 20%; left: 15%; animation-delay: 0s; }
        .sparkle-2 { top: 60%; left: 80%; animation-delay: 0.5s; }
        .sparkle-3 { top: 40%; left: 10%; animation-delay: 1s; }
        .sparkle-4 { top: 70%; left: 85%; animation-delay: 1.5s; }
        .sparkle-5 { top: 30%; left: 90%; animation-delay: 2s; }

        @keyframes sparkleFloat {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
          50% { transform: translateY(-20px) scale(1.5); opacity: 1; }
        }

        /* Buket konteyneri */
        .bouquet-container {
          position: relative;
          width: 400px;
          height: 500px;
          transform: scale(0.9);
        }

        /* Saplar */
        .stems {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
        }

        .stem {
          position: absolute;
          width: 4px;
          height: 0;
          background: linear-gradient(to bottom, #2d5016, #4a7c2c);
          border-radius: 2px;
          bottom: 0;
          transform-origin: bottom center;
          animation: growStem 1s ease-out forwards;
        }

        .stem-1 { left: -40px; animation-delay: 0.2s; height: 200px; transform: rotate(-8deg); }
        .stem-2 { left: -20px; animation-delay: 0.4s; height: 220px; transform: rotate(-4deg); }
        .stem-3 { left: 0; animation-delay: 0.6s; height: 240px; }
        .stem-4 { left: 20px; animation-delay: 0.8s; height: 220px; transform: rotate(4deg); }
        .stem-5 { left: 40px; animation-delay: 1s; height: 200px; transform: rotate(8deg); }

        @keyframes growStem {
          from { height: 0; }
          to { height: inherit; }
        }

        /* Yapraklar */
        .leaf {
          position: absolute;
          width: 30px;
          height: 15px;
          background: linear-gradient(135deg, #4a7c2c 0%, #2d5016 100%);
          border-radius: 0 50% 50% 0;
          opacity: 0;
          animation: leafAppear 0.5s ease-out forwards;
        }

        .leaf-1 { bottom: 120px; left: -35px; transform: rotate(-45deg); animation-delay: 1.2s; }
        .leaf-2 { bottom: 140px; left: 15px; transform: rotate(30deg) scaleX(-1); animation-delay: 1.4s; }
        .leaf-3 { bottom: 100px; left: -15px; transform: rotate(-30deg); animation-delay: 1.6s; }
        .leaf-4 { bottom: 110px; left: 25px; transform: rotate(45deg) scaleX(-1); animation-delay: 1.8s; }

        @keyframes leafAppear {
          from { opacity: 0; transform: scale(0) rotate(0deg); }
          to { opacity: 1; transform: scale(1) rotate(inherit); }
        }

        /* Çiçekler */
        .flowers {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100%;
          height: 300px;
        }

        .rose {
          position: absolute;
          width: 80px;
          height: 80px;
          opacity: 0;
          transform: scale(0) rotate(0deg);
        }

        .rose-center {
          top: 80px;
          left: 50%;
          margin-left: -40px;
          animation: bloomRose 1s ease-out 2s forwards;
        }

        .rose-left {
          top: 40px;
          left: 30%;
          margin-left: -40px;
          animation: bloomRose 1s ease-out 2.5s forwards;
        }

        .rose-right {
          top: 50px;
          right: 25%;
          margin-right: -40px;
          animation: bloomRose 1s ease-out 3s forwards;
        }

        .rose-bottom-left {
          top: 120px;
          left: 20%;
          margin-left: -40px;
          animation: bloomRose 1s ease-out 3.5s forwards;
        }

        .rose-bottom-right {
          top: 130px;
          right: 15%;
          margin-right: -40px;
          animation: bloomRose 1s ease-out 4s forwards;
        }

        @keyframes bloomRose {
          0% { opacity: 0; transform: scale(0) rotate(0deg); }
          60% { opacity: 1; transform: scale(1.1) rotate(180deg); }
          100% { opacity: 1; transform: scale(1) rotate(180deg); }
        }

        /* Gül yaprakları */
        .rose-petals {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .petal {
          position: absolute;
          width: 35px;
          height: 35px;
          border-radius: 50% 50% 50% 0;
          top: 50%;
          left: 50%;
          transform-origin: 0 0;
        }

        /* Merkez gül - Kırmızı */
        .rose-center .petal {
          background: radial-gradient(circle at 30% 30%, #ff6b9d, #c9184a);
        }

        .rose-center .petal-1 { transform: translate(-50%, -50%) rotate(0deg); }
        .rose-center .petal-2 { transform: translate(-50%, -50%) rotate(60deg); }
        .rose-center .petal-3 { transform: translate(-50%, -50%) rotate(120deg); }
        .rose-center .petal-4 { transform: translate(-50%, -50%) rotate(180deg); }
        .rose-center .petal-5 { transform: translate(-50%, -50%) rotate(240deg); }
        .rose-center .petal-6 { transform: translate(-50%, -50%) rotate(300deg); }

        /* Sol gül - Pembe */
        .rose-left .petal {
          background: radial-gradient(circle at 30% 30%, #ffb3d9, #ff9eb5);
        }

        .rose-left .petal-1 { transform: translate(-50%, -50%) rotate(0deg); }
        .rose-left .petal-2 { transform: translate(-50%, -50%) rotate(72deg); }
        .rose-left .petal-3 { transform: translate(-50%, -50%) rotate(144deg); }
        .rose-left .petal-4 { transform: translate(-50%, -50%) rotate(216deg); }
        .rose-left .petal-5 { transform: translate(-50%, -50%) rotate(288deg); }

        /* Sağ gül - Şeftali */
        .rose-right .petal {
          background: radial-gradient(circle at 30% 30%, #ffd4a3, #ffb380);
        }

        .rose-right .petal-1 { transform: translate(-50%, -50%) rotate(0deg); }
        .rose-right .petal-2 { transform: translate(-50%, -50%) rotate(72deg); }
        .rose-right .petal-3 { transform: translate(-50%, -50%) rotate(144deg); }
        .rose-right .petal-4 { transform: translate(-50%, -50%) rotate(216deg); }
        .rose-right .petal-5 { transform: translate(-50%, -50%) rotate(288deg); }

        /* Sol alt gül - Lavanta */
        .rose-bottom-left .petal {
          background: radial-gradient(circle at 30% 30%, #e5c5f1, #c9a0dc);
        }

        .rose-bottom-left .petal-1 { transform: translate(-50%, -50%) rotate(0deg); }
        .rose-bottom-left .petal-2 { transform: translate(-50%, -50%) rotate(72deg); }
        .rose-bottom-left .petal-3 { transform: translate(-50%, -50%) rotate(144deg); }
        .rose-bottom-left .petal-4 { transform: translate(-50%, -50%) rotate(216deg); }
        .rose-bottom-left .petal-5 { transform: translate(-50%, -50%) rotate(288deg); }

        /* Sağ alt gül - Altın */
        .rose-bottom-right .petal {
          background: radial-gradient(circle at 30% 30%, #f4e4c1, #d4a574);
        }

        .rose-bottom-right .petal-1 { transform: translate(-50%, -50%) rotate(0deg); }
        .rose-bottom-right .petal-2 { transform: translate(-50%, -50%) rotate(72deg); }
        .rose-bottom-right .petal-3 { transform: translate(-50%, -50%) rotate(144deg); }
        .rose-bottom-right .petal-4 { transform: translate(-50%, -50%) rotate(216deg); }
        .rose-bottom-right .petal-5 { transform: translate(-50%, -50%) rotate(288deg); }

        .rose-center-dot {
          position: absolute;
          width: 20px;
          height: 20px;
          background: radial-gradient(circle, #ffd700, #d4a574);
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        /* Kurdele */
        .ribbon {
          position: absolute;
          bottom: 180px;
          left: 50%;
          transform: translateX(-50%);
          opacity: 0;
          animation: ribbonAppear 0.8s ease-out 4.5s forwards;
        }

        .ribbon-left, .ribbon-right {
          position: absolute;
          width: 60px;
          height: 80px;
          background: linear-gradient(135deg, #d4a574 0%, #b8935f 100%);
          border-radius: 0 0 30px 30px;
          top: 0;
        }

        .ribbon-left {
          left: -70px;
          transform: rotate(-15deg);
          clip-path: polygon(0 0, 100% 0, 80% 100%, 20% 85%);
        }

        .ribbon-right {
          right: -70px;
          transform: rotate(15deg);
          clip-path: polygon(0 0, 100% 0, 80% 85%, 20% 100%);
        }

        .ribbon-knot {
          position: absolute;
          width: 40px;
          height: 40px;
          background: radial-gradient(circle, #d4a574, #b8935f);
          border-radius: 50%;
          top: -10px;
          left: 50%;
          transform: translateX(-50%);
          box-shadow: 0 4px 15px rgba(212, 165, 116, 0.5);
        }

        .ribbon-knot::before,
        .ribbon-knot::after {
          content: '';
          position: absolute;
          width: 30px;
          height: 30px;
          background: #d4a574;
          border-radius: 50%;
          top: 5px;
        }

        .ribbon-knot::before { left: -20px; }
        .ribbon-knot::after { right: -20px; }

        @keyframes ribbonAppear {
          from { opacity: 0; transform: translateX(-50%) translateY(-20px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }

        /* Mektup */
        .letter-container {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120px;
          height: 80px;
          cursor: pointer;
          transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          animation: letterFloat 2s ease-in-out infinite, letterAppear 1s ease-out 5.5s forwards;
          opacity: 0;
          z-index: 100;
        }

        .letter-container.open {
          width: 600px;
          height: 700px;
          cursor: default;
        }

        @keyframes letterAppear {
          from { opacity: 0; transform: translate(-50%, -50%) scale(0); }
          to { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }

        @keyframes letterFloat {
          0%, 100% { transform: translate(-50%, -50%) translateY(0); }
          50% { transform: translate(-50%, -50%) translateY(-10px); }
        }

        .letter-container.open {
          animation: none;
        }

        /* Zarf */
        .envelope {
          position: absolute;
          width: 100%;
          height: 100%;
          transition: all 0.6s ease;
        }

        .envelope-body {
          position: absolute;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #fef7f0 0%, #f5e6d3 100%);
          border: 2px solid #d4a574;
          border-radius: 4px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .envelope-flap {
          position: absolute;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #f5e6d3 0%, #e8d4b8 100%);
          border: 2px solid #d4a574;
          border-radius: 4px;
          transform-origin: top center;
          transition: transform 0.6s ease;
          clip-path: polygon(0 0, 50% 60%, 100% 0);
          z-index: 2;
        }

        .envelope-flap::after {
          content: '♥';
          position: absolute;
          top: 20%;
          left: 50%;
          transform: translateX(-50%);
          font-size: 24px;
          color: #c9184a;
        }

        .letter-container.open .envelope-flap {
          transform: rotateX(180deg);
        }

        .letter-container.open .envelope {
          opacity: 0.3;
          transform: scale(1.2);
        }

        /* Mektup kağıdı */
        .letter-paper {
          position: absolute;
          width: 90%;
          height: 90%;
          top: 5%;
          left: 5%;
          background: linear-gradient(to bottom, #fefefe 0%, #fef7f0 100%);
          border-radius: 8px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
          opacity: 0;
          transform: translateY(20px) scale(0.8);
          transition: all 0.6s ease 0.3s;
          overflow-y: auto;
          z-index: 3;
        }

        .letter-container.open .letter-paper {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .letter-content {
          padding: 40px;
          color: #2a2a2a;
        }

        .letter-title {
          font-size: 32px;
          color: #c9184a;
          margin-bottom: 24px;
          text-align: center;
          font-weight: 700;
        }

        .letter-text {
          font-family: var(--font-sans);
          font-size: 16px;
          line-height: 1.8;
          color: #2a2a2a;
        }

        .letter-text p {
          margin-bottom: 20px;
          text-align: justify;
        }

        .letter-signature {
          margin-top: 40px;
          text-align: right;
          font-style: italic;
          font-size: 18px;
        }

        .signature-name {
          display: block;
          margin-top: 10px;
          font-size: 20px;
          color: #d4a574;
          font-weight: 600;
        }

        .letter-hearts {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 30px;
          font-size: 28px;
          color: #ff9eb5;
        }

        .letter-hearts span {
          animation: heartBeat 1.5s ease-in-out infinite;
        }

        .letter-hearts span:nth-child(2) {
          animation-delay: 0.2s;
        }

        .letter-hearts span:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.2); }
          50% { transform: scale(1); }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .bouquet-container {
            transform: scale(0.6);
          }

          .letter-container.open {
            width: 90vw;
            height: 80vh;
          }

          .letter-content {
            padding: 20px;
          }

          .letter-title {
            font-size: 24px;
          }

          .letter-text {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  )
}
