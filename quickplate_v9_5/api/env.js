
export default function handler(req,res){
  res.setHeader('Content-Type','application/json');
  res.status(200).send(JSON.stringify({
    SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '',
    SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '',
    STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || process.env.STRIPE_PUBLISHABLE_KEY || '',
    PLAN_BASIC_PRICE_ID: process.env.PLAN_BASIC_PRICE_ID || '',
    PLAN_PRO_PRICE_ID: process.env.PLAN_PRO_PRICE_ID || ''
  }));
}
