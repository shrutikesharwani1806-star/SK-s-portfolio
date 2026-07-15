"use client";
import { useEffect, useState } from "react";

export default function TransparentWaxSeal({ className, style }) {
  const [processedSrc, setProcessedSrc] = useState("/image/wax-seal.png");

  useEffect(() => {
    const img = new Image();
    img.src = "/image/wax-seal.png";
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Loop through all pixels and make light/white pixels transparent
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Match white and near-white pixels (threshold: 215)
        if (r > 215 && g > 215 && b > 215) {
          data[i + 3] = 0; // Set alpha to 0 (fully transparent)
        }
      }
      ctx.putImageData(imgData, 0, 0);
      setProcessedSrc(canvas.toDataURL());
    };
  }, []);

  return (
    <img 
      src={processedSrc} 
      alt="wax seal" 
      className={className} 
      style={style} 
    />
  );
}
