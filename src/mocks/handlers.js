import { http, HttpResponse } from 'msw';

// In-memory data used only when running `npm run dev`.
let items = [
  { id: 1, name: 'Notebook', price: 3.5 },
  { id: 2, name: 'Pen', price: 1.25 },
  { id: 3, name: 'Backpack', price: 18 },
];
let nextId = 4;

export const handlers = [
  http.get('/api/items', () => HttpResponse.json(items)),
  http.post('/api/items', async ({ request }) => {
    const body = await request.json();
    const item = { id: nextId++, ...body };
    items = [...items, item];
    return HttpResponse.json(item, { status: 201 });
  }),
];
