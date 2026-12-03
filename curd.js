const mongoose = require('mongoose');
const readline = require('readline/promises');
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

const Course = mongoose.model('Course', { title: String, duration: String, fees: Number });

async function start() {
  await mongoose.connect('mongodb://127.0.0.1:27017/curdopt');

  while (true) {
    const choice = await rl.question('\n1.Create  2.Read  3.Update  4.Delete  5.Exit : ');

    if (choice === '1') {
      const title = await rl.question('Title: ');
      const duration = await rl.question('Duration: ');
      const fees = await rl.question('Fees: ');
      console.log('Saved:', await Course.create({ title, duration, fees: Number(fees) }));
    }
    else if (choice === '2') {
      const search = await rl.question('Search title (Enter for all): ');
      const filter = search ? { title: { $regex: search, $options: 'i' } } : {};
      console.log(await Course.find(filter));
    }
    else if (choice === '3') {
      const title = await rl.question('Enter exact Title to update: ');
      const duration = await rl.question('New Duration: ');
      const fees = await rl.question('New Fees: ');
      const updated = await Course.findOneAndUpdate(
        { title },
        { duration, fees: Number(fees) },
        { new: true }
      );
      console.log(updated ? 'Updated:' : 'Course not found', updated || '');
    }
    else if (choice === '4') {
      const title = await rl.question('Enter exact Title to delete: ');
      const deleted = await Course.findOneAndDelete({ title });
      console.log(deleted ? 'Deleted:' : 'Course not found', deleted || '');
    }
    else if (choice === '5') break;
  }

  rl.close();
  await mongoose.disconnect();
}

start();