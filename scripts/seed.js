import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed...");

  // Clear existing data
  await prisma.payment.deleteMany({});
  await prisma.lineItem.deleteMany({});
  await prisma.invoice.deleteMany({});

  // Create sample invoices
  const invoice1 = await prisma.invoice.create({
    data: {
      invoiceNumber: "INV-001",
      customerName: "Acme Corporation",
      issueDate: new Date("2024-01-01"),
      dueDate: new Date("2024-02-01"),
      status: "DRAFT",
      lineItems: {
        create: [
          {
            description: "Web Development Services",
            quantity: 40,
            unitPrice: 150,
            lineTotal: 40 * 150,
          },
          {
            description: "UI/UX Design",
            quantity: 20,
            unitPrice: 100,
            lineTotal: 20 * 100,
          },
        ],
      },
    },
  });

  // Update total and balance due for invoice1
  const total1 = 40 * 150 + 20 * 100; // 8000
  await prisma.invoice.update({
    where: { id: invoice1.id },
    data: {
      total: total1,
      balanceDue: total1,
    },
  });

  // Create second invoice with payment
  const invoice2 = await prisma.invoice.create({
    data: {
      invoiceNumber: "INV-002",
      customerName: "Tech Startup Inc.",
      issueDate: new Date("2024-01-15"),
      dueDate: new Date("2024-02-15"),
      status: "DRAFT",
      lineItems: {
        create: [
          {
            description: "API Development",
            quantity: 80,
            unitPrice: 120,
            lineTotal: 80 * 120,
          },
          {
            description: "Database Design",
            quantity: 30,
            unitPrice: 110,
            lineTotal: 30 * 110,
          },
          {
            description: "Testing & QA",
            quantity: 20,
            unitPrice: 90,
            lineTotal: 20 * 90,
          },
        ],
      },
    },
  });

  // Update total and balance due for invoice2
  const total2 = 80 * 120 + 30 * 110 + 20 * 90; // 13,800
  await prisma.invoice.update({
    where: { id: invoice2.id },
    data: {
      total: total2,
      balanceDue: total2,
    },
  });

  // Create third invoice with full payment
  const invoice3 = await prisma.invoice.create({
    data: {
      invoiceNumber: "INV-003",
      customerName: "Global Enterprises Ltd.",
      issueDate: new Date("2023-12-01"),
      dueDate: new Date("2024-01-01"),
      status: "PAID",
      amountPaid: 5000,
      balanceDue: 0,
      lineItems: {
        create: [
          {
            description: "Consulting Services",
            quantity: 50,
            unitPrice: 100,
            lineTotal: 50 * 100,
          },
        ],
      },
      payments: {
        create: [
          {
            amount: 5000,
            paymentDate: new Date("2024-01-05"),
          },
        ],
      },
    },
  });

  // Update total for invoice3
  const total3 = 50 * 100; // 5000
  await prisma.invoice.update({
    where: { id: invoice3.id },
    data: {
      total: total3,
    },
  });

  console.log("✅ Seed completed successfully!");
  console.log(`Created ${3} invoices with sample data`);
}

main()
  .catch((error) => {
    console.error("❌ Error during seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
