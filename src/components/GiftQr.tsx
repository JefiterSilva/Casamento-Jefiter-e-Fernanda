"use client";

import { QRCodeSVG } from "qrcode.react";

const PT_CALLING_CODE = "351";
const DEFAULT_MBWAY_PHONE = "910330646";

type GiftQrProps = {
  value?: string;
};

function toMbwayQrPayload(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const national = digits.startsWith(PT_CALLING_CODE)
    ? digits.slice(PT_CALLING_CODE.length)
    : digits;

  return `+${PT_CALLING_CODE}${national}`;
}

export function GiftQr({ value = DEFAULT_MBWAY_PHONE }: GiftQrProps) {
  const payload = toMbwayQrPayload(value);

  return (
    <div className="bg-cream p-3">
      <QRCodeSVG
        value={payload}
        size={180}
        level="M"
        marginSize={4}
        bgColor="#f4efe8"
        fgColor="#2c2824"
        title="Código QR para enviar dinheiro por MB WAY para 910 330 646"
      />
    </div>
  );
}
