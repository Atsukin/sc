"use client";

import { newsItems } from '@/data/news'

export default function InfoSection() {
  return (
    <section className="bg-gradient-to-br from-[#121212] via-[#1E1E1E] to-[#222222] text-gray-200 py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 左カラム */}
          <div className="space-y-8">
            <div
              style={{
                backgroundImage: "url('/images/service01_img_new.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className="bg-gray-900 rounded-lg overflow-hidden shadow-lg relative h-64"
            >
              <div className="absolute inset-0 bg-opacity-10 flex items-center"></div>
              <div style={{ zIndex: 999 }} className="p-4">
                <span className="text-[#FFF] text-sm">#SERVICES</span>
                <h4 className="text-lg font-semibold mt-1 text-white">
                  エネルギー事業
                </h4>
              </div>
            </div>
            <div
              style={{
                backgroundImage: "url('/images/service02_img_new.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className="bg-gray-900 rounded-lg overflow-hidden shadow-lg relative h-64"
            >
              <div className="absolute inset-0 bg-opacity-10"></div>
              <div className="p-4">
                <span className="text-[#D4E157] text-sm">#SERVICES</span>
                <h4 className="text-lg font-semibold mt-1 text-white">農業</h4>
              </div>
            </div>
          </div>

          {/* 中央カラム */}
          <div className="space-y-8 md:block flex flex-col-reverse">
            <div
              style={{ overflowY: "scroll" }}
              className="bg-gray-900 rounded-lg p-6 h-64 md:mt-0 mt-8"
            >
              <h3 className="text-2xl font-bold mb-4 text-[#FFFFFF]">NEWS</h3>
              <ul className="space-y-4">
                {newsItems.map((item, index) => (
                  <li key={index}>
                    <span className="block text-[#D4E157]">{item.date}</span>
                    <p className="text-gray-300 whitespace-pre-line">
                      {item.content}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div
              style={{
                backgroundImage: "url('/images/service03_img_new.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className="bg-gray-900 rounded-lg overflow-hidden shadow-lg relative h-64 md:space-y-6"
            >
              <div className="absolute inset-0 bg-opacity-10"></div>
              <div className="p-4">
                <span className="text-[#D4E157] text-sm">#SERVICES</span>
                <h4 className="text-lg font-semibold mt-1 text-gray-200">
                  住宅
                </h4>
              </div>
            </div>
          </div>

          {/* 右カラム */}
          <div className="space-y-8">
            <div className="bg-transparent rounded-lg overflow-hidden shadow-lg p-6 h-64 md:block hidden">
              <img
                src="/images/SC_logo_white.png"
                alt="宮城県名取市の株式会社SCのロゴ_通常"
                className="w-full"
              />
              <p className="text-xl font-bold mt-4 text-right text-[#fff]">
                エネルギーを与える会社
              </p>
            </div>
            <div
              style={{
                backgroundImage: "url('/images/top_content02-1_img.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className="bg-gray-900 rounded-lg overflow-hidden shadow-lg relative h-64"
            >
              <div className="absolute inset-0 bg-opacity-0"></div>
              <div className="relative z-10 p-4 h-full flex flex-col justify-end">
                <span className="text-[#D4E157] text-sm">#MESSAGE</span>
                <h4 className="text-lg font-semibold mt-1 text-white">
                  CEOメッセージ
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
