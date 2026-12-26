import { ago } from './dates.js';
import { getReleases } from './releases.js';

const form = document.querySelector('#form');
const input = document.querySelector('#repo');
const list = document.querySelector('#list');
const status = document.querySelector('#status');

function row({ version, date, note }) {
  const item = document.createElement('li');
  const name = document.createElement('b');
  const time = document.createElement('time');
  const text = document.createElement('span');
  name.textContent = version;
  time.textContent = ago(date);
  time.dateTime = date;
  text.textContent = note;
  item.append(name, time, text);
  return item;
}

async function show(event) {
  event?.preventDefault();
  status.textContent = 'Loading...';
  list.replaceChildren();
  try {
    const releases = await getReleases(input.value.trim());
    list.append(...releases.map(row));
    status.textContent = `${releases.length} newest releases`;
  } catch (error) {
    status.textContent = error.message;
  }
}

form.addEventListener('submit', show);
show();
