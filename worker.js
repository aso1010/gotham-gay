export default {
  async fetch() {
    return new Response(null, {
      status: 301,
      headers: {
        Location: 'https://theangel.biz/',
        'Cache-Control': 'no-cache',
      },
    });
  },
};
