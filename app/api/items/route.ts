let items: { id: number; name: string }[] = [];
let nextId = 1;

export async function GET() {
  return Response.json(items);
}

export async function POST(req: Request) {
  const { name } = await req.json();
  const newItem = { id: nextId++, name };
  items.push(newItem);
  return Response.json(newItem);
}

export async function PUT(req: Request) {
  const { id, name } = await req.json();
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return new Response("Not found", { status: 404 });
  }

  items[index].name = name;
  return Response.json(items[index]);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  items = items.filter((item) => item.id !== id);
  return Response.json({ message: "Deleted" });
}
