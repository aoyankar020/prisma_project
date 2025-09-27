import { Post, Prisma } from "@prisma/client";
import { prisma } from "../../../config/db";
import { count } from "console";

const createPost = async (payload: Prisma.PostCreateInput) => {
  try {
    const isCreated = await prisma.post.create({
      data: payload,
      include: {
        author: {
          select: { id: true, email: true, name: true },
        },
      },
    });
    console.log("Post created successfully:", isCreated);
    return isCreated;
  } catch (error) {
    console.error("Error creating post:", error);
    throw error;
  }
};
const getPosts = async ({
  page = 1,
  limit,
  search,
  featured,
}: {
  page?: number;
  limit: number;
  search?: string;
  featured?: boolean;
}) => {
  console.log("limit se", limit);
  console.log("Page se", page);
  const skip = page > 0 ? (page - 1) * limit : 0;
  // step one ====================

  // const where: Prisma.PostWhereInput = {
  //   OR: [
  //     {
  //       title: {
  //         contains: search,
  //         mode: "insensitive",
  //       },
  //     },
  //     {
  //       content: {
  //         contains: search,
  //         mode: "insensitive",
  //       },
  //     },
  //   ],
  //   featured: featured,
  // };

  // step 2 ========================
  // const where: Prisma.PostWhereInput = {};
  // if (search) {
  //   where.OR = [
  //     {
  //       title: {
  //         contains: search,
  //         mode: "insensitive",
  //       },
  //     },
  //     {
  //       content: {
  //         contains: search,
  //         mode: "insensitive",
  //       },
  //     },
  //   ];
  // }
  // if (where.featured !== undefined) {
  //   where.featured = featured;
  // }

  // Approch 3 ==================== complex
  // const where: Prisma.PostWhereInput = {
  //   AND: [
  //     search
  //       ? {
  //           OR: [
  //             {
  //               title: {
  //                 contains: search,
  //                 mode: "insensitive",
  //               },
  //             },
  //             {
  //               content: {
  //                 contains: search,
  //                 mode: "insensitive",
  //               },
  //             },
  //           ],
  //         }
  //       : undefined,

  //     typeof featured === "boolean" ? { featured } : undefined,
  //   ].filter(Boolean) as Prisma.PostWhereInput[], // <-- removes undefined
  // };

  // Approch 4 =============== more cleaner
  const where: Prisma.PostWhereInput = {
    ...(search && {
      OR: [
        { title: { contains: search, mode: "insensitive" } },
        { content: { contains: search, mode: "insensitive" } },
      ],
    }),
    ...(typeof featured === "boolean" && { featured }),
  };

  const posts = await prisma.post.findMany({
    where,
    skip,
    take: limit,
    orderBy: { createdAt: "asc" },
  });
  const total = await prisma.post.count({ where });
  return {
    posts,
    data: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};
const getPostById = async (id: number): Promise<Post> => {
  try {
    return await prisma.$transaction(async (ts) => {
      await ts.post.update({
        where: { id },
        data: {
          view: {
            increment: 1,
          },
        },
      });
      const result = await ts.post.findUnique({
        where: { id },
      });
      return result as Post;
    });
  } catch (error) {
    console.error("Error in getPostById:", error);
    throw error;
  }
};

const updatePost = async (id: number, data: Partial<Post>) => {
  const response = await prisma.post.update({
    where: { id },
    data,
  });
  return response;
};
const deletePost = async (id: number) => {
  const response = await prisma.post.delete({ where: { id } });
  return response;
};
export const postService = {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
};
