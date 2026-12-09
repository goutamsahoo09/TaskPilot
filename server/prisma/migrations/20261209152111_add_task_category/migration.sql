-- CreateEnum
CREATE TYPE "Category" AS ENUM ('STUDY', 'WORK', 'PERSONAL', 'FITNESS', 'OTHER');

-- AlterTable
ALTER TABLE "Task" ADD COLUMN     "category" "Category" NOT NULL DEFAULT 'OTHER';

-- CreateIndex
CREATE INDEX "Task_userId_category_idx" ON "Task"("userId", "category");
