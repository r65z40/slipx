import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding Slipx database...");

  // Clean existing data
  await prisma.playbackEvent.deleteMany();
  await prisma.resumePoint.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.viewingSession.deleteMany();
  await prisma.device.deleteMany();
  await prisma.platformAccount.deleteMany();
  await prisma.userPreference.deleteMany();
  await prisma.user.deleteMany();

  // Create demo user
  const passwordHash = await bcrypt.hash("slipx2026", 12);

  const user = await prisma.user.create({
    data: {
      email: "demo@slipx.app",
      name: "Alex Demo",
      passwordHash,
    },
  });

  console.log(`✅ User created: ${user.email}`);

  // Preferences
  await prisma.userPreference.create({
    data: {
      userId: user.id,
      rewindPreference: 30,
      sleepBehavior: "pause_only",
      morningNotifications: true,
      webNotifications: true,
      pushNotifications: true,
    },
  });

  // Devices
  const browserDevice = await prisma.device.create({
    data: {
      userId: user.id,
      name: "MacBook Pro — Chrome",
      type: "browser",
      lastSyncedAt: new Date(),
      isActive: true,
    },
  });

  const extensionDevice = await prisma.device.create({
    data: {
      userId: user.id,
      name: "Extension Chrome",
      type: "extension",
      lastSyncedAt: new Date(),
      isActive: true,
    },
  });

  const mobileDevice = await prisma.device.create({
    data: {
      userId: user.id,
      name: "iPhone 15 Pro",
      type: "mobile",
      lastSyncedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      isActive: true,
    },
  });

  console.log("✅ Devices created");

  // Platform accounts
  for (const platform of ["netflix", "youtube", "disney", "prime"]) {
    await prisma.platformAccount.create({
      data: { userId: user.id, platform, isConnected: true },
    });
  }

  // Viewing sessions
  const sessions = [
    {
      platform: "netflix",
      contentTitle: "Stranger Things",
      contentSubtitle: "Le monde à l'envers",
      season: 4,
      episode: 7,
      currentTimestamp: 4354,
      safeResumeTimestamp: 4324,
      rewindApplied: 30,
      status: "simulated_sleep",
      sourceType: "extension",
      deviceId: extensionDevice.id,
      startedAt: new Date("2026-03-08T21:15:00Z"),
      stoppedAt: new Date("2026-03-08T23:42:00Z"),
      sleepSimulatedAt: new Date("2026-03-08T23:42:00Z"),
    },
    {
      platform: "youtube",
      contentTitle: "The Art of Programming — Full Course 2026",
      contentSubtitle: "freeCodeCamp",
      season: null,
      episode: null,
      contentUrl: "https://youtube.com/watch?v=example",
      currentTimestamp: 7821,
      safeResumeTimestamp: 7791,
      rewindApplied: 30,
      status: "simulated_sleep",
      sourceType: "extension",
      deviceId: extensionDevice.id,
      startedAt: new Date("2026-03-07T20:30:00Z"),
      stoppedAt: new Date("2026-03-07T22:15:00Z"),
      sleepSimulatedAt: new Date("2026-03-07T22:15:00Z"),
    },
    {
      platform: "disney",
      contentTitle: "The Mandalorian",
      contentSubtitle: "Le rachat",
      season: 3,
      episode: 5,
      currentTimestamp: 2134,
      safeResumeTimestamp: 2104,
      rewindApplied: 30,
      status: "completed",
      sourceType: "web",
      deviceId: browserDevice.id,
      startedAt: new Date("2026-03-06T21:00:00Z"),
      stoppedAt: new Date("2026-03-06T21:30:00Z"),
      sleepSimulatedAt: new Date("2026-03-06T21:30:00Z"),
    },
    {
      platform: "prime",
      contentTitle: "The Boys",
      contentSubtitle: "L'affrontement",
      season: 4,
      episode: 2,
      currentTimestamp: 3200,
      safeResumeTimestamp: 3170,
      rewindApplied: 30,
      status: "resumed",
      sourceType: "extension",
      deviceId: extensionDevice.id,
      startedAt: new Date("2026-03-05T22:00:00Z"),
      stoppedAt: new Date("2026-03-05T23:10:00Z"),
      sleepSimulatedAt: new Date("2026-03-05T23:10:00Z"),
    },
    {
      platform: "netflix",
      contentTitle: "Wednesday",
      contentSubtitle: "L'heure du jugement",
      season: 1,
      episode: 8,
      currentTimestamp: 2800,
      safeResumeTimestamp: 2770,
      rewindApplied: 30,
      status: "completed",
      sourceType: "web",
      deviceId: browserDevice.id,
      startedAt: new Date("2026-03-04T21:30:00Z"),
      stoppedAt: new Date("2026-03-04T22:45:00Z"),
      sleepSimulatedAt: new Date("2026-03-04T22:45:00Z"),
    },
  ];

  for (const sessionData of sessions) {
    const session = await prisma.viewingSession.create({
      data: {
        userId: user.id,
        ...sessionData,
      },
    });

    // Create resume point
    await prisma.resumePoint.create({
      data: {
        sessionId: session.id,
        timestamp: sessionData.currentTimestamp,
        safeTimestamp: sessionData.safeResumeTimestamp,
        rewindSeconds: sessionData.rewindApplied,
      },
    });

    // Create events
    await prisma.playbackEvent.create({
      data: {
        sessionId: session.id,
        eventType: "play",
        timestamp: 0,
      },
    });

    await prisma.playbackEvent.create({
      data: {
        sessionId: session.id,
        eventType: "sleep_simulated",
        timestamp: sessionData.currentTimestamp,
        metadata: {
          rewindSeconds: sessionData.rewindApplied,
          safeTimestamp: sessionData.safeResumeTimestamp,
        },
      },
    });
  }

  console.log(`✅ ${sessions.length} sessions created`);

  // Notifications
  await prisma.notification.create({
    data: {
      userId: user.id,
      title: "Bonjour ! Votre session vous attend",
      body: 'Vous vous êtes arrêté à 1:12:34 sur "Stranger Things". Reprenez à 1:12:04.',
      read: false,
    },
  });

  await prisma.notification.create({
    data: {
      userId: user.id,
      title: "Session sauvegardée",
      body: 'Votre session "The Art of Programming" a été sauvegardée avec succès.',
      read: true,
    },
  });

  console.log("✅ Notifications created");
  console.log("");
  console.log("🎉 Seed complete!");
  console.log("");
  console.log("📧 Demo account:");
  console.log("   Email: demo@slipx.app");
  console.log("   Password: slipx2026");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
