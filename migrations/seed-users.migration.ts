import mongoose, {Schema} from 'mongoose';
import {requiredEnvStr} from '../src/shared/helpers/utils.js';

const MONGO_CORE_URL = requiredEnvStr('MONGO_CORE_URL');
const MONGO_CORE_DB_NAME = requiredEnvStr('MONGO_CORE_DB_NAME');
const MONGO_URI = `${MONGO_CORE_URL}/${MONGO_CORE_DB_NAME}`;

const TOTAL = 2_000_000;
const BATCH_SIZE = 10_000;

const UsersSchema = new Schema(
  {
    name: {type: String, required: true},
    email: {type: String, required: true},
    phone: {type: String, required: true},
    dateOfBirth: {type: Date, required: true},
  },
  {timestamps: true}
);

const UsersModel = mongoose.model('UsersEntity', UsersSchema, 'users');

function randomDate(start = new Date(1960, 0, 1), end = new Date(2005, 0, 1)): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function makeUser(i: number) {
  return {
    name: `User ${i}`,
    email: `user${i}@example.com`,
    phone: `+380${String(i).padStart(9, '0')}`,
    dateOfBirth: randomDate(),
  };
}

async function run(): Promise<void> {
  await mongoose.connect(MONGO_URI);

  const count = await UsersModel.countDocuments();
  if (count > 0) {
    console.log(`Users already exist: ${count}`);
    await mongoose.disconnect();
    return;
  }

  let inserted = 0;
  for (let i = 0; i < TOTAL; i += BATCH_SIZE) {
    const batch: Array<ReturnType<typeof makeUser>> = [];
    const end = Math.min(i + BATCH_SIZE, TOTAL);
    for (let j = i; j < end; j++) batch.push(makeUser(j));

    await UsersModel.insertMany(batch, {ordered: false});
    inserted += batch.length;
    console.log(`Inserted ${inserted}/${TOTAL}`);
  }

  await mongoose.disconnect();
}

run().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
