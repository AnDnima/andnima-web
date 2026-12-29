// Các bài trong mục Tìm hiểu, biên tập từ loạt bài Chorus of Aroma của fanpage An D.nima Healing.
// Thêm bài mới: chép một khối bên dưới, đổi slug và nội dung.
export type Phan = { tieuDe: string; anh?: { file: string; alt: string }; doan: string[]; y?: [string, string][] };
export type BaiViet = { slug: string; chuDe: string; ten: string; tomTat: string; anh: string; moDau: string[]; phan: Phan[]; nguon: { ten: string; url: string }[] };

const pmc = (id: string) => `https://pmc.ncbi.nlm.nih.gov/articles/PMC${id}/`;
const pubmed = (id: string) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;

export const baiViet: BaiViet[] = [
  {
    slug: "thau-hieu-cang-thang", chuDe: "Căng thẳng, phần 1", ten: "Thấu hiểu căng thẳng",
    tomTat: "Căng thẳng vừa đủ giúp ta làm được việc. Khi nào thì nó bắt đầu quá sức?",
    anh: "bai-thau-hieu.jpg",
    moDau: [
      "Căng thẳng có thể đến từ công việc, học tập, tiền bạc hay các mối quan hệ. Có lúc nó rất rõ, có lúc âm thầm đến mức ta không nhận ra.",
      "Đó là phản ứng của cơ thể và tinh thần trước những tình huống bất lợi. Ai cũng có, và có nó không có nghĩa là bạn yếu đuối.",
    ],
    phan: [
      { tieuDe: "Như ly cà phê sữa mỗi sáng", anh: { file: "bai-thau-hieu.jpg", alt: "Hai nhân vật não bộ: một bận rộn với sách, điện thoại và cà phê, một rối bời vì quá tải" }, doan: [
        "Uống vừa đủ, ly cà phê cho bạn năng lượng để bắt đầu ngày mới. Căng thẳng cũng vậy: ở mức vừa phải, nó thúc ta tập trung và hoàn thành việc quan trọng.",
        "Uống quá nhiều thì tim đập nhanh, tay run, đêm khó ngủ. Căng thẳng kéo dài cũng làm cả thể chất lẫn tinh thần mất cân bằng. Nhiều nghiên cứu ghi nhận căng thẳng mạn tính có liên quan đến những thay đổi bất lợi của hệ miễn dịch [1].",
      ] },
      { tieuDe: "Dấu hiệu bạn đang quá sức", doan: ["Mỗi người phản ứng một kiểu. Bạn thử xem mình có đang gặp vài điều dưới đây và chúng có kéo dài không."], y: [
        ["Suy nghĩ", "khó tập trung, hay lo lắng, đãng trí."],
        ["Cảm xúc", "dễ cáu, khó chịu, sợ hãi hoặc trầm buồn."],
        ["Hành vi", "ít chăm sóc bản thân, bỏ các hoạt động quen thuộc, ăn uống thất thường, uống rượu bia nhiều hơn."],
        ["Cơ thể", "đau đầu, huyết áp cao, thay đổi cân nặng, rối loạn tiêu hóa, ngủ không ngon."],
      ] },
      { tieuDe: "Nhận ra là bước đầu tiên", doan: [
        "Khi gọi được tên trạng thái của mình, bạn sẽ dễ chọn cách ứng phó hơn: nghỉ một nhịp, bớt một việc, hay nói với người mình tin.",
        "Nếu các dấu hiệu kéo dài nhiều tuần hoặc ảnh hưởng đến việc học, việc làm, bạn nên gặp bác sĩ hoặc chuyên gia tâm lý. Nếu bạn có ý nghĩ làm hại bản thân, hãy tìm người ở bên và đến cơ sở y tế gần nhất ngay.",
      ] },
    ],
    nguon: [{ ten: "Morey và cộng sự, Current Directions in Stress and Human Immune Function", url: pmc("4465119") }],
  },
  {
    slug: "mui-huong-va-cang-thang", chuDe: "Căng thẳng, phần 2", ten: "Quản lý căng thẳng cùng mùi hương",
    tomTat: "Mùi hương đi vào não bằng đường nào, bốn nhóm tinh dầu quen thuộc và cách dùng an toàn.",
    anh: "bai-co-che.jpg",
    moDau: ["Có khi chỉ một mùi quen thoáng qua cũng đủ làm bạn dịu lại. Khứu giác có một lối đi riêng tới vùng não xử lý cảm xúc, và liệu pháp mùi hương dựa trên điều đó."],
    phan: [
      { tieuDe: "Mùi hương đi vào não thế nào?", anh: { file: "bai-co-che.jpg", alt: "Nhân vật não bộ lo lắng cạnh các bánh răng: con đường mùi hương, trung tâm cảm xúc, chuỗi phản ứng thần kinh và nội tiết tố" }, doan: ["Các giác quan khác thường phải qua đồi thị, trạm trung chuyển của não, rồi mới tới vỏ não. Mùi hương thì khác."], y: [
        ["Con đường mùi hương", "phân tử mùi chạm vào các thụ thể trong mũi, rồi tín hiệu đi thẳng tới hành khứu giác."],
        ["Trung tâm cảm xúc", "từ đó, tín hiệu tới hạch hạnh nhân, nơi tham gia xử lý cảm xúc, chỉ qua rất ít chặng [1]. Vì vậy một mùi hương dễ gợi lại ký ức kèm cảm xúc."],
        ["Phản ứng của cơ thể", "một số nghiên cứu nhỏ ghi nhận nhịp tim, huyết áp hoặc cortisol giảm sau khi ngửi tinh dầu, nhưng kết quả chưa đồng nhất."],
      ] },
      { tieuDe: "Bốn nhóm tinh dầu quen thuộc", anh: { file: "bai-tinh-dau.jpg", alt: "Hoa ngọc lan tây, cam và hoa cam, bó oải hương, lá xô thơm" }, doan: ["Đây là những gì nghiên cứu trên người đã thấy. Phần lớn là thử nghiệm nhỏ, nên hãy xem như gợi ý để thử, không phải lời hứa."], y: [
        ["Ngọc lan tây", "trong một thử nghiệm trên nam giới khỏe mạnh, huyết áp giảm sau khi ngửi, còn nhóm đối chứng thì không thay đổi đáng kể [2]."],
        ["Họ cam quýt", "nhóm ngửi mùi cam ngọt giữ được sự bình tĩnh tốt hơn khi làm một bài thử gây lo âu [3]."],
        ["Oải hương", "được nghiên cứu nhiều nhất. Tổng hợp các thử nghiệm cho thấy lo âu có giảm, nhưng tác giả vẫn cần những nghiên cứu chất lượng tốt hơn [4]."],
        ["Xô thơm", "kết quả còn trái chiều. Ở một thử nghiệm trên bệnh nhân nữ, cortisol có xu hướng giảm nhưng không khác biệt rõ so với nhóm đối chứng [5]."],
      ] },
      { tieuDe: "Dùng thế nào cho đúng?", anh: { file: "bai-su-dung.jpg", alt: "Ba cách dùng: khuếch tán tinh dầu hoặc đốt nến, thoa và mát-xa, pha nước tắm" }, doan: [], y: [
        ["Ngửi", "dùng máy khuếch tán hoặc đốt nến thơm trong phòng thoáng. Đây là cách dễ bắt đầu nhất."],
        ["Thoa và mát-xa", "luôn pha loãng tinh dầu với dầu nền, thử trước trên một vùng da nhỏ. Tránh nắng sau khi thoa tinh dầu họ cam quýt vì da có thể bị kích ứng do ánh sáng [6]."],
        ["Ngâm mình", "tinh dầu không tan trong nước, nên hãy hòa với dầu nền trước khi cho vào bồn."],
      ] },
      { tieuDe: "Trước khi bạn thử", doan: [
        "Không uống tinh dầu. Nếu bạn đang mang thai, cho con bú, bị hen, dị ứng hoặc đang điều trị bệnh, hãy hỏi bác sĩ trước. Trẻ nhỏ và thú cưng cũng nhạy cảm với tinh dầu hơn người lớn.",
        "Các kết quả trên đến từ nghiên cứu với tinh dầu, không phải thử nghiệm trên nến của An. Nến thơm là một cách tạo khoảng nghỉ dễ chịu, không thay thế việc điều trị.",
      ] },
    ],
    nguon: [
      { ten: "Kadohisa, Effects of odor on emotion, with implications", url: pmc("3794443") },
      { ten: "Effects of Ylang-Ylang aroma on blood pressure and heart rate in healthy men", url: pmc("3836517") },
      { ten: "Effect of sweet orange aroma on experimental anxiety in humans", url: pubmed("22849536") },
      { ten: "How Strong is the Evidence for the Anxiolytic Efficacy of Lavender?", url: pubmed("31743795") },
      { ten: "Randomized Controlled Trial for Salvia sclarea or Lavandula angustifolia", url: pmc("3700459") },
      { ten: "Viện Ung thư Quốc gia Hoa Kỳ, Aromatherapy With Essential Oils", url: "https://www.cancer.gov/about-cancer/treatment/cam/hp/aromatherapy-pdq" },
    ],
  },
  {
    slug: "giac-ngu-cuoc-dua-cua-nao-bo", chuDe: "Giấc ngủ, phần 1", ten: "Giấc ngủ, một cuộc đua của não bộ?",
    tomTat: "Khi bạn ngủ, não vẫn sắp xếp ký ức và cảm xúc. Vì sao có đêm nó không chịu dừng lại?",
    anh: "bai-tri-nho.jpg",
    moDau: ["Ngủ trông có vẻ là lúc mọi thứ tắt đi. Thật ra não bạn vẫn đang làm việc, chỉ là theo một nhịp khác."],
    phan: [
      { tieuDe: "Củng cố trí nhớ", anh: { file: "bai-tri-nho.jpg", alt: "Nhân vật não bộ suy nghĩ: phân loại thông tin, xung thần kinh, tái cấu trúc có mục đích" }, doan: [
        "Trong lúc bạn ngủ, não phân loại những gì đã gặp trong ngày, giữ lại điều cần và sắp xếp lại. Các nhóm tế bào thần kinh hoạt động trở lại theo từng đợt, như đang ôn bài.",
        "Mùi hương cũng có mặt trong câu chuyện này. Trong một thí nghiệm, người tham gia ngửi một mùi khi học vị trí các hình, rồi ngửi lại mùi đó lúc ngủ sâu. Sáng hôm sau họ nhớ tốt hơn. Ngửi lại khi thức thì không có tác dụng này [1].",
      ] },
      { tieuDe: "Điều hòa cảm xúc", anh: { file: "bai-cam-xuc.jpg", alt: "Nhân vật não bộ mệt mỏi cầm chiếc mặt nạ cười: giải mã áp lực tâm lý, trạm gác giác quan, cánh cửa mở với thế giới bên ngoài" }, doan: [
        "Giấc ngủ giúp não gỡ bớt áp lực của ngày hôm trước. Sau một đêm thức trắng, vùng não phản ứng với cảm xúc hoạt động mạnh hơn, trong khi khả năng kiềm lại yếu đi [2]. Vì vậy thiếu ngủ thì chuyện nhỏ cũng dễ làm ta bực.",
        "Khi ngủ, não vẫn để hé một cánh cửa với bên ngoài. Tiếng động lớn có thể đánh thức bạn, còn mùi thì thường không, dù não vẫn ghi nhận [3]. Đó cũng là lý do bạn phải tắt nến trước khi ngủ: đừng trông chờ mùi khói sẽ đánh thức mình.",
      ] },
      { tieuDe: "Khi não không chịu nghỉ", anh: { file: "bai-nhan-thuc.jpg", alt: "Nhân vật não bộ mất ngủ, đếm cừu và nhìn đồng hồ: vòng lặp suy nghĩ lo âu" }, doan: [
        "Bạn nằm xuống, và đầu bắt đầu chạy: việc chưa xong, câu nói lúc chiều, rồi tới nỗi lo “mấy giờ rồi mà mình chưa ngủ”. Càng lo mất ngủ, cơ thể càng tỉnh.",
        "Các nhà nghiên cứu gọi đây là kích thích nhận thức trước giờ ngủ. Nó liên quan đến chuyện khó vào giấc nhiều hơn cả sự căng cứng của cơ thể. Lâu dần, chính chiếc giường cũng có thể thành tín hiệu khiến bạn tỉnh táo [4].",
      ] },
      { tieuDe: "Hướng tới giấc ngủ trọn vẹn", anh: { file: "bai-tron-ven.jpg", alt: "Nhân vật não bộ cầm bông hoa giữa mây và sao: vỗ về tâm trí, tín hiệu phù hợp, tác động từ môi trường" }, doan: ["Bạn không thể ra lệnh cho mình ngủ, nhưng có thể gửi cho não những tín hiệu phù hợp."], y: [
        ["Môi trường", "phòng tối, mát, yên tĩnh. Giảm ánh sáng và màn hình trước giờ ngủ."],
        ["Tâm trí", "viết ra giấy việc còn dang dở để khỏi phải nhớ trong đầu."],
        ["Nhịp quen", "giữ giờ ngủ và giờ dậy đều đặn, kể cả cuối tuần."],
      ] },
    ],
    nguon: [
      { ten: "Odor cueing during slow-wave sleep benefits memory (có tóm tắt thí nghiệm gốc của Rasch, 2007)", url: pmc("5748395") },
      { ten: "Losing Neutrality: The Neural Basis of Impaired Emotional Control without Sleep", url: pmc("6605430") },
      { ten: "Cortical Odor Processing in Health and Disease", url: pmc("4284974") },
      { ten: "Cognitive factors and processes in models of insomnia: A systematic review", url: pmc("10909484") },
    ],
  },
  {
    slug: "mui-huong-cho-giac-ngu", chuDe: "Giấc ngủ, phần 2", ten: "Mùi hương, bãi đáp cho những tâm trí bay bổng",
    tomTat: "Hai cách dùng mùi hương trước giờ ngủ: kỹ thuật tiếp đất và tạo một tín hiệu quen thuộc.",
    anh: "bai-dieu-kien.jpg",
    moDau: ["Ở phần 1, ta thấy tâm trí có thể cứ bay mãi khi cơ thể đã nằm xuống. Phần này nói về hai cách dùng mùi hương để giúp nó tìm chỗ đáp."],
    phan: [
      { tieuDe: "Kỹ thuật tiếp đất", anh: { file: "bai-tiep-dat.jpg", alt: "Nhân vật não bộ ngồi thiền: sự xao nhãng tích cực, liệu pháp mùi hương, ứng dụng trong tâm lý trị liệu" }, doan: [
        "Tiếp đất (grounding) là đưa sự chú ý về hiện tại qua các giác quan. Đây là một kiểu xao nhãng tích cực: thay vì cãi nhau với nỗi lo, bạn cho não một việc cụ thể để làm. Kỹ thuật này được dùng trong hỗ trợ tâm lý, nhất là khi một người bị cuốn vào ký ức hay cảm xúc khó chịu [1].",
        "Bài tập phổ biến là 5-4-3-2-1. Bạn thở chậm rồi lần lượt tìm:",
      ], y: [
        ["5 thứ", "bạn nhìn thấy."], ["4 thứ", "bạn chạm được."], ["3 thứ", "bạn nghe thấy."],
        ["2 mùi", "bạn ngửi được. Một mùi hương bạn thích sẽ giúp bước này dễ hơn."], ["1 vị", "trong miệng bạn lúc này."],
      ] },
      { tieuDe: "Điều kiện hóa cổ điển", anh: { file: "bai-dieu-kien.jpg", alt: "Nhân vật não bộ ngủ ngon trong chăn: tín hiệu sinh học an toàn, xoa dịu hệ thần kinh, không gian có mùi hương quen thuộc" }, doan: [
        "Trong thí nghiệm nổi tiếng của Pavlov, chú chó nghe tín hiệu trước mỗi bữa ăn, lâu dần chỉ nghe tín hiệu cũng tiết nước bọt. Mùi hương có thể được học theo cách tương tự: nếu một mùi luôn đi cùng lúc bạn thư giãn, nó có thể trở thành tín hiệu rằng đã đến lúc nghỉ và mình đang an toàn.",
        "Trong một nghiên cứu với 96 phụ nữ, những người ngửi mùi áo của người yêu cảm thấy ít căng thẳng hơn [2]. Riêng việc tập cho một mùi hương thành tín hiệu ngủ thì chưa có nhiều thử nghiệm trực tiếp, nên bạn hãy xem đây là một thói quen dễ chịu đáng thử.",
      ] },
      { tieuDe: "Thử một nghi thức buổi tối", doan: ["Điều quan trọng là lặp lại cùng một mùi, cùng một giờ, trong vài tuần."], y: [
        ["Trước giờ ngủ khoảng 1 giờ", "thắp nến ở phòng thoáng, giảm bớt đèn."],
        ["Trong lúc nến cháy", "đọc vài trang sách, giãn cơ hoặc làm bài 5-4-3-2-1. Để điện thoại ra xa."],
        ["Trước khi lên giường", "tắt nến, chờ tim nến tắt hẳn. Không bao giờ ngủ khi nến còn cháy."],
      ] },
      { tieuDe: "Mùi hương giúp được đến đâu?", doan: [
        "Một tổng hợp 15 thử nghiệm ở người có rối loạn giấc ngủ cho thấy ngửi tinh dầu oải hương có thể cải thiện chất lượng giấc ngủ. Tuy vậy các nghiên cứu khác nhau nhiều và còn nguy cơ sai lệch, nên tác giả khuyên thận trọng [3].",
        "Mùi hương có thể hỗ trợ, nhưng không chữa mất ngủ. Nếu bạn khó ngủ nhiều đêm mỗi tuần và kéo dài, hãy gặp bác sĩ hoặc chuyên gia tâm lý.",
      ] },
    ],
    nguon: [
      { ten: "Bệnh viện Hull, NHS (Anh), 5-4-3-2-1 Grounding Technique", url: "https://www.hey.nhs.uk/wp/wp-content/uploads/2023/02/HEY1318-2022-5-4-3-2-1-Grounding-Technique.pdf" },
      { ten: "Hofer và cộng sự, Olfactory cues from romantic partners and strangers influence women's responses to stress", url: pubmed("29293018") },
      { ten: "Effects of Lavender Essential Oil on People With Sleep Disorders: A Systematic Review and Meta-Analysis", url: pmc("13793688") },
    ],
  },
];
