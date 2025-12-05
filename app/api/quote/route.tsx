export async function GET() {
  try {
    const res = await fetch("https://zenquotes.io/api/random", {
      cache: "no-store",
    });
    const data = await res.json();

    // ZenQuotes returns an array of quotes
    return Response.json({
      content: data[0].q,
      author: data[0].a,
    });
  } catch (error) {
    return Response.json({ error: "Failed to fetch quote" }, { status: 500 });
  }
}
