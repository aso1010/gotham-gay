export default {
  async fetch() {
    return new Response(null, {
      status: 301,
      headers: {
        Location: 'https://argelysoriach.com/',
        'Cache-Control': 'no-cache',
      },
    });
  },
};
