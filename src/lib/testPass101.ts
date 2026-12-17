import { isMongoAvailable } from "@/lib/hybridDb";
import { AdminSettings } from "@/models/AdminSettings";

export const TEST_101_PASS = {
  name: "Dummy Test All Day",
  email: "dummy.allday17@elitestudyzone.in",
  phone: "9876541717",
  bookingRef: "ESZ-DUMMY-101",
  accessCode: "TEST101",
  fitfaatUserId: "617431",
  fitfaatGymUserId: "658121",
  codeEssl: "658121Lib",
  qrUrl: "https://www.fitfaat.com/Upload/CodeESSLQRCode/QR_658121Lib_v2.png",
  seatId: "seat-05",
  seatLabel: "Workstation 5 (Seat no 5)",
};

declare global {
  // eslint-disable-next-line no-var
  var eszTest101Active: boolean | undefined;
}

export function matchesTest101Qr(rawQr: string): boolean {
  const clean = (rawQr || "").trim().toUpperCase();
  if (!clean) return false;
  return (
    clean === "TEST101" ||
    clean === "TEST-101" ||
    clean === "TEST 101" ||
    clean === "DUMMYALLDAY" ||
    clean === "658121LIB" ||
    clean === "QR_658121LIB" ||
    clean.includes("658121") ||
    clean === "649258LIB" ||
    clean === "QR_649258LIB" ||
    clean === "GU649258" ||
    clean === "QR_GU649258" ||
    clean.includes("649258") ||
    clean.startsWith("ESZQR-TEST-101") ||
    clean.startsWith("ESZQR-ESZ-DUMMY-101")
  );
}

export async function isTest101Active(): Promise<boolean> {
  if (typeof global.eszTest101Active === "boolean") {
    if (await isMongoAvailable()) {
      try {
        const s = await AdminSettings.findOne().select("testPass101Active").lean();
        if (s && typeof s.testPass101Active === "boolean") {
          global.eszTest101Active = s.testPass101Active;
        }
      } catch {}
    }
    return global.eszTest101Active;
  }

  if (await isMongoAvailable()) {
    try {
      const s = await AdminSettings.findOne().select("testPass101Active").lean();
      if (s && typeof s.testPass101Active === "boolean") {
        global.eszTest101Active = s.testPass101Active;
        return s.testPass101Active;
      }
    } catch {}
  }

  global.eszTest101Active = true;
  return true;
}

export async function setTest101Active(active: boolean): Promise<boolean> {
  global.eszTest101Active = active;
  if (await isMongoAvailable()) {
    try {
      await AdminSettings.findOneAndUpdate(
        {},
        { $set: { testPass101Active: active } },
        { upsert: true }
      );
    } catch (e) {
      console.warn("[Test 101] Mongo toggle persist warning:", e);
    }
  }
  return active;
}
