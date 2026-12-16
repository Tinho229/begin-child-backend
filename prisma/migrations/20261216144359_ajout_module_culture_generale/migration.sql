-- CreateTable
CREATE TABLE "culture_categories" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT,
    "position" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "culture_categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "culture_articles" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "imageUrl" TEXT,
    "wikipediaUrl" TEXT,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "categoryId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "culture_articles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "culture_categories_slug_key" ON "culture_categories"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "culture_articles_slug_key" ON "culture_articles"("slug");

-- CreateIndex
CREATE INDEX "culture_articles_categoryId_idx" ON "culture_articles"("categoryId");

-- AddForeignKey
ALTER TABLE "culture_articles" ADD CONSTRAINT "culture_articles_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "culture_categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;
