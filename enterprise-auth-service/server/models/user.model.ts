/**
 * Native Mock Prisma Client / Database Array
 * Demonstrates persistence to local memory as a substitute for production DSN strings
 */
export interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  createdAt: string;
}

class MockPrismaClient {
  private memoryStore: UserRecord[] = [];

  public user = {
    findUnique: async (args: { where: { email: string } }): Promise<UserRecord | null> => {
      // Simulate database latency & potential connection hiccups
      await new Promise((res) => setTimeout(res, 50)); 
      
      const user = this.memoryStore.find((u) => u.email === args.where.email);
      return user || null;
    },

    create: async (args: { data: Omit<UserRecord, 'id' | 'createdAt'> }): Promise<UserRecord> => {
      await new Promise((res) => setTimeout(res, 50));

      const newUser: UserRecord = {
        id: crypto.randomUUID(),
        ...args.data,
        createdAt: new Date().toISOString(),
      };
      
      this.memoryStore.push(newUser);
      return newUser;
    }
  };
}

export const db = new MockPrismaClient();
