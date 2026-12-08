#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function fail(message) {
  console.error(message);
  process.exitCode = 1;
}

function readTodos() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, todos: [] };
  let data;
  try {
    data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    throw new Error('Không đọc được dữ liệu todos.json.');
  }
  if (!data || !Array.isArray(data.todos)) throw new Error('Dữ liệu todos.json không hợp lệ.');
  const greatestId = data.todos.reduce((max, todo) => Math.max(max, Number(todo.id) || 0), 0);
  const nextId = Number.isSafeInteger(data.nextId) && data.nextId > greatestId
    ? data.nextId
    : greatestId + 1;
  return { nextId, todos: data.todos };
}

function writeTodos(data) {
  fs.writeFileSync(DATA_FILE, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function validId(raw) {
  if (!/^\d+$/.test(raw || '')) return null;
  const id = Number(raw);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function run(args) {
  const [command, ...rest] = args;
  if (!command) return fail('Cách dùng: node todo.js <add|list|done|rename|delete> [tham số]');

  let data;
  try {
    data = readTodos();
  } catch (error) {
    return fail(error.message);
  }

  if (command === 'list') {
    if (rest.length) return fail('Lệnh list không nhận tham số.');
    if (data.todos.length === 0) return console.log('Chưa có việc nào.');
    for (const todo of [...data.todos].sort((a, b) => a.id - b.id)) {
      const due = todo.due ? ` (hạn ${todo.due})` : '';
      console.log(`#${todo.id} [${todo.done ? 'x' : ' '}] ${todo.title}${due}`);
    }
    return;
  }

  if (command === 'add') {
    let title;
    let due;
    if (rest[0] === '--due') return fail('Tên việc không được rỗng; dùng add "<tên>" [--due YYYY-MM-DD].');
    const dueIndex = rest.indexOf('--due');
    if (dueIndex >= 0) {
      if (dueIndex !== 1 || rest.length !== 3) return fail('Cách dùng: add "<tên>" [--due YYYY-MM-DD].');
      [title] = rest;
      due = rest[2];
      if (!validDate(due)) return fail('Hạn phải là ngày hợp lệ dạng YYYY-MM-DD.');
    } else {
      if (rest.length !== 1) return fail('Cách dùng: add "<tên>" [--due YYYY-MM-DD].');
      [title] = rest;
    }
    if (!title.trim()) return fail('Tên việc không được rỗng.');
    const todo = { id: data.nextId++, title, done: false };
    if (due) todo.due = due;
    data.todos.push(todo);
    try { writeTodos(data); } catch { return fail('Không lưu được dữ liệu.'); }
    return console.log(`Đã thêm #${todo.id}: ${todo.title}`);
  }

  if (command === 'done' || command === 'rename' || command === 'delete') {
    const expected = command === 'rename' ? 2 : 1;
    if (rest.length !== expected) return fail(`Cách dùng: ${command} <số>${command === 'rename' ? ' "<tên mới>"' : ''}.`);
    const id = validId(rest[0]);
    if (id === null) return fail('Số việc phải là số nguyên dương.');
    const index = data.todos.findIndex(todo => todo.id === id);
    if (index === -1) return fail(`Không tìm thấy việc #${id}.`);
    const todo = data.todos[index];
    if (command === 'done') {
      todo.done = true;
      try { writeTodos(data); } catch { return fail('Không lưu được dữ liệu.'); }
      return console.log(`Đã xong #${id}: ${todo.title}`);
    }
    if (command === 'rename') {
      const title = rest[1];
      if (!title.trim()) return fail('Tên việc không được rỗng.');
      todo.title = title;
      try { writeTodos(data); } catch { return fail('Không lưu được dữ liệu.'); }
      return console.log(`Đã đổi tên #${id}: ${title}`);
    }
    data.todos.splice(index, 1);
    try { writeTodos(data); } catch { return fail('Không lưu được dữ liệu.'); }
    return console.log(`Đã xóa #${id}: ${todo.title}`);
  }

  fail(`Lệnh không hợp lệ: ${command}.`);
}

run(process.argv.slice(2));
