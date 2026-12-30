/*
  EDIT YOUR QUIZ HERE
  correctIndex: answer number starts at 0
  Example: correctIndex: 1 means the SECOND option is correct.
  You can add or remove questions. Keep 2–4 options per question.
*/
const quizQuestions = [
  {
    japanese: "シュエダゴン・パゴダはどの都市にありますか？",
    burmese: "ရွှေတိဂုံစေတီတော်သည် ဘယ်မြို့တွင် တည်ရှိသလဲ။",
    options: ["マンダレー / မန္တလေး", "ヤンゴン / ရန်ကုန်", "バガン / ပုဂံ", "ネピドー / နေပြည်တော်"],
    correctIndex: 1,
    explanation: "ရွှေတိဂုံစေတီတော်သည် ရန်ကုန်မြို့တွင် တည်ရှိပါတယ်။"
  },
  {
    japanese: "ミャンマーの水祭りは何と呼ばれていますか？",
    burmese: "မြန်မာ့ရေသဘင်ပွဲတော်ကို ဘယ်လိုခေါ်သလဲ။",
    options: ["ティンジャン / သင်္ကြန်", "タディンジュ / သီတင်းကျွတ်", "タザウンダイン / တန်ဆောင်တိုင်", "カソン / ကဆုန်"],
    correctIndex: 0,
    explanation: "မြန်မာ့နှစ်သစ်ကူး ရေသဘင်ပွဲတော်ကို သင်္ကြန်လို့ ခေါ်ပါတယ်။"
  },
  {
    japanese: "ミャンマーの伝統的な衣装は何ですか？",
    burmese: "မြန်မာ့ရိုးရာဝတ်စုံကို ဘယ်လိုခေါ်သလဲ။",
    options: ["キモノ / ကီမိုနို", "ハンボック / ဟန်ဘောက်", "ロンジー / လုံချည်", "サリー / ဆာရီ"],
    correctIndex: 2,
    explanation: "လုံချည်ဟာ မြန်မာနိုင်ငံရဲ့ ရိုးရာဝတ်စားဆင်ယင်မှုတစ်ခု ဖြစ်ပါတယ်။"
  },
  {
    japanese: "ミャンマーで有名な伝統料理はどれですか？",
    burmese: "မြန်မာနိုင်ငံရဲ့ နာမည်ကြီး ရိုးရာအစားအစာက ဘယ်ဟာလဲ။",
    options: ["寿司 / ဆူရှီ", "モヒンガー / မုန့်ဟင်းခါး", "ラーメン / ရာမင်", "ピザ / ပီဇာ"],
    correctIndex: 1,
    explanation: "မုန့်ဟင်းခါးဟာ မြန်မာနိုင်ငံမှာ လူကြိုက်များတဲ့ ရိုးရာအစားအစာတစ်မျိုးပါ။"
  },
  {
    japanese: "ミャンマーで顔や肌に塗る伝統的なものは何ですか？",
    burmese: "မြန်မာလူမျိုးတွေ မျက်နှာနဲ့အသားအရေပေါ်မှာ လိမ်းလေ့ရှိတဲ့ ရိုးရာပစ္စည်းက ဘာလဲ။",
    options: ["タナカ / သနပ်ခါး", "香水 / ရေမွှေး", "口紅 / နှုတ်ခမ်းနီ", "ヘナ / ဟင်နာ"],
    correctIndex: 0,
    explanation: "သနပ်ခါးဟာ မြန်မာ့ရိုးရာ အလှအပပစ္စည်းတစ်ခု ဖြစ်ပါတယ်။"
  }
];
/* Added from the user's submitted quiz questions and images */
quizQuestions.push(
  {
    japanese: "What is the capital city of Myanmar? / ミャンマーの首都はどこですか。",
    burmese: "မြန်မာနိုင်ငံ၏ မြို့တော်က ဘယ်မြို့လဲ။",
    image: "assets/capital_flag.png",
    options: ["Yangon（ヤンゴン）", "Naypyidaw（ネーピードー）", "Mandalay（マンダレー）", "Bagan（バガン）"],
    correctIndex: 1,
    explanation: "မြန်မာနိုင်ငံ၏ မြို့တော်မှာ နေပြည်တော် ဖြစ်ပါတယ်။"
  },
  {
    japanese: "一部の女性が真鍮の首輪を身につけることで知られる民族はどれですか。",
    burmese: "ကြေးဝါလည်ကွင်း ဝတ်ဆင်တဲ့ ရိုးရာဓလေ့ကြောင့် လူသိများတဲ့ လူမျိုးစုက ဘယ်သူလဲ။",
    image: "assets/kayah.png",
    options: ["Kayah（カヤー族）", "Mon（モン族）", "Bamar（ビルマ族）", "Rakhine（ラカイン族）"],
    correctIndex: 0,
    explanation: "ပေးထားတဲ့ မေးခွန်းအရ အဖြေက Kayah（カヤー族） ဖြစ်ပါတယ်။"
  },
  {
    japanese: "この絵文字はミャンマーの何のお祭りを表していますか。 💦 🎉 🌸 🇲🇲",
    burmese: "ဒီ emoji တွေက မြန်မာ့ဘယ်ပွဲတော်ကို ကိုယ်စားပြုသလဲ။",
    image: "assets/thingyan.jpg",
    options: ["Thingyan（ティンジャン祭り）", "Thadingyut（ダディンジュ祭り）", "Tazaungdaing（タザウンダイン祭り）", "Waso（ワーゾー祭り）"],
    correctIndex: 0,
    explanation: "သင်္ကြန်ပွဲတော်ဟာ မြန်မာ့နှစ်သစ်ကူး ရေသဘင်ပွဲတော် ဖြစ်ပါတယ်။"
  },
  {
    japanese: "この有名な橋はどこにありますか。",
    burmese: "ဒီနာမည်ကြီး တံတားက ဘယ်နေရာမှာ ရှိသလဲ။",
    image: "assets/bridge.jpg",
    options: ["Yangon（ヤンゴン）", "Mandalay（マンダレー）", "Bagan（バガン）", "Bago（バゴー）"],
    correctIndex: 1,
    explanation: "ပုံမှာပြထားတဲ့ ဦးပိန်တံတားက မန္တလေးတိုင်း အမရပူရမှာ ရှိပါတယ်။"
  },
  {
    japanese: "ミャンマーの伝統的な顔に塗るものは「_____」と呼ばれています。",
    burmese: "မြန်မာ့ရိုးရာ မျက်နှာလိမ်းပစ္စည်းကို ဘယ်လိုခေါ်သလဲ။",
    options: ["Thanaka（タナカ）", "Wasabi（わさび）", "Matcha（抹茶）", "Honey（はちみつ）"],
    correctIndex: 0,
    explanation: "သနပ်ခါးဟာ မြန်မာ့ရိုးရာ အလှအပပစ္စည်းတစ်မျိုး ဖြစ်ပါတယ်။"
  },
  {
    japanese: "ミャンマーの伝統的な服は何と呼ばれていますか。",
    burmese: "မြန်မာ့ရိုးရာ ဝတ်စုံကို ဘယ်လိုခေါ်သလဲ။",
    image: "assets/longyi.jpg",
    options: ["Kimono（着物）", "Hanbok（韓服）", "Longyi（ロンジー）", "Saree（サリー）"],
    correctIndex: 2,
    explanation: "လုံချည်ဟာ မြန်မာ့ရိုးရာဝတ်စုံတစ်ခု ဖြစ်ပါတယ်။"
  },
  {
    japanese: "私は何千ものパゴダがある有名な古代都市です。私はどこですか。",
    burmese: "ထောင်ပေါင်းများစွာသော စေတီပုထိုးတွေရှိတဲ့ ရှေးဟောင်းမြို့က ဘယ်မြို့လဲ။",
    image: "assets/bagan.jpeg",
    options: ["Bagan（バガン）", "Yangon（ヤンゴン）", "Naypyidaw（ネピドー）", "Pathein（パテイン）"],
    correctIndex: 0,
    explanation: "ပုဂံဟာ ရှေးဟောင်းစေတီပုထိုးများစွာရှိတဲ့ နာမည်ကြီး မြို့တစ်မြို့ ဖြစ်ပါတယ်။"
  },
  {
    japanese: "ミャンマーの首都はどこですか。",
    burmese: "မြန်မာနိုင်ငံရဲ့ မြို့တော်က ဘယ်မြို့လဲ။",
    image: "assets/quiz13.jpg",
    options: [
        "ヤンゴン",
        "ネーピードー",
        "マンダレー",
        "バガン"
    ],
    correctIndex: 1,
    explanation: "မြန်မာနိုင်ငံရဲ့ မြို့တော်က နေပြည်တော် ဖြစ်ပါတယ်။"
  }
  
);
