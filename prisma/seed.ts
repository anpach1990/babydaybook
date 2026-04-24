import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.reminder.deleteMany();
  await prisma.growthEvent.deleteMany();
  await prisma.nappyEvent.deleteMany();
  await prisma.sleepEvent.deleteMany();
  await prisma.feedEvent.deleteMany();
  await prisma.baby.deleteMany();

  const baby = await prisma.baby.create({
    data: {
      name: "Baby",
      dateOfBirth: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
      feedingType: "mixed",
      notes: "Demo baby profile",
    },
  });

  await prisma.feedEvent.create({
    data: {
      babyId: baby.id,
      time: new Date(Date.now() - 2 * 60 * 60 * 1000),
      amountMl: 90,
      notes: "Fed well",
    },
  });

  await prisma.sleepEvent.create({
    data: {
      babyId: baby.id,
      startTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
      endTime: new Date(Date.now() - 3 * 60 * 60 * 1000),
      notes: "Short nap",
    },
  });

  await prisma.nappyEvent.create({
    data: {
      babyId: baby.id,
      time: new Date(Date.now() - 90 * 60 * 1000),
      type: "wet",
      notes: "Normal",
    },
  });

  await prisma.reminder.create({
    data: {
      babyId: baby.id,
      type: "checkup",
      title: "Book next health visitor check",
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      notes: "Check growth and feeding routine",
    },
  });

  console.log("Seed data created");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async error => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });