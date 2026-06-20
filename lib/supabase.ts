// import { createClient } from "@supabase/supabase-js";


// export const supabase = createClient(
//   process.env.SUPABASE_URL!,
//   process.env.SUPABASE_KEY!
// );
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://qzfvsscnypmhrtqpctga.supabase.co",
  process.env.SUPABASE_SECRET_KEY!
);