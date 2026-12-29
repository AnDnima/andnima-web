import Link from "next/link";
import { anh, lienHe, muiCham, sanPham, type SanPham, giam, chiDuong } from "@/lib/data";
import { Gia } from "./Gia";
import { DanhSachBai } from "./BaiViet";
import { ChonMua } from "./ChonMua";
import { TimMui } from "./TimMui";
import { TinhGio } from "./TinhGio";
import { MayXanh, NguSac, ThuyBa } from "./Van";

const giaTu = (s: SanPham) => { const g = s.loai.chon.map((c) => c.gia), m = Math.min(...g); return <Gia n={m} tu={Math.max(...g) > m} />; };

function HaiBo() {
  return <div className="bo">{sanPham.map((s) => (
    <article key={s.slug}>
      <Link href={`/san-pham/${s.slug}`} className="bo-anh" tabIndex={-1} aria-hidden="true"><img src={anh(s.anh[0].file)} alt="" /></Link>
      <div>
        <h3>{s.ten}</h3><p className="lon">{s.phu}</p><p>{s.moTa}</p>
        <ul className="bo-mui" aria-label="Mùi hương">{s.mui.map((m) => <li key={m.id}>{m.ten}</li>)}</ul>
        <div className="hang">{giaTu(s)}<Link className="nut" href={`/san-pham/${s.slug}`}>Chọn mùi<span className="an"> {s.ten}</span></Link></div>
      </div>
    </article>
  ))}</div>;
}

export const TrangChu = () => (
  <>
    <section className="mo-dau">
      <MayXanh kieu="dau" />
      <div className="khung">
        <div className="loi">
          <h1>Nến thơm kể chuyện văn hóa Việt</h1>
          <p>An D.nima làm nến thủ công từ những hình ảnh thân quen: Tháp Rùa bên Hồ Gươm, đầm sen, làn mây trên tà áo Nhật Bình.</p>
          <div className="hang"><Link className="nut" href="/san-pham">Xem hai bộ sưu tập</Link><Link className="nut phu" href="/gioi-thieu">Chuyện của An</Link></div>
        </div>
        <div className="canh"><img className="may-sau" src={anh("may-nho.webp")} alt="" /><img className="thap" src={anh("thap.webp")} width="730" height="1150" alt="Nến Tháp Rùa ba tầng màu vàng" /></div>
      </div>
      <ThuyBa />
    </section>
    <section className="khung doan"><h2>Hai bộ sưu tập</h2>{giam > 0 && <p className="lon">Đang giảm {giam}% cho tất cả sản phẩm.</p>}<HaiBo /></section>
    <section className="nen-xanh"><MayXanh kieu="goc" /><div className="khung doan"><h2>Tìm mùi hương của bạn</h2><TimMui /></div></section>
    <section className="chuyen"><img src={anh("hoa-tiet.jpg")} alt="Tranh Tháp Rùa giữa lá sen, nét vàng" loading="lazy" /><div className="khung">
      <h2>Một góc Hồ Gươm trên bàn của bạn</h2><div><p>Hộp quà Sắc Hương Đô Thành vẽ lá sen, mây và Tháp Rùa bằng nét vàng. Bên trong là ngọn tháp hai tầng nến, có thiệp để bạn viết lời chúc.</p><Link className="nut" href="/san-pham/sac-huong-do-thanh">Xem Sắc Hương Đô Thành</Link></div>
    </div></section>
  </>
);

export const TrangSanPham = () => (
  <div className="khung trang"><h1>Sản phẩm</h1><HaiBo />
    <h2>Sáu mùi hương của Chạm</h2>
    <ul className="mui">{muiCham.map((m) => <li key={m.id} className={m.nhom === "Gỗ" ? "go" : m.nhom === "Hoa" ? "hoa" : "trai"}><h3>{m.ten}</h3><p><b>{m.tinh}.</b> {m.moTa}</p></li>)}</ul>
  </div>
);

export const TrangChiTiet = ({ sp }: { sp: SanPham }) => (
  <div className="khung trang">
    <p><Link href="/san-pham">Tất cả sản phẩm</Link></p>
    <div className="hai ct">
      <div className="anh">{sp.anh.map((a, i) => <img key={a.file} src={anh(a.file)} alt={a.alt} loading={i ? "lazy" : undefined} />)}</div>
      <div><h1>{sp.ten}</h1><p className="lon">{sp.phu}</p><ChonMua sp={sp} /></div>
    </div>
    <div className="hai"><div>{sp.gioiThieu.map((g) => <p key={g}>{g}</p>)}</div>
      <dl>{sp.thongSo.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl></div>
  </div>
);

export const TrangGioiThieu = () => (
  <>
    <section className="nen-la"><MayXanh kieu="goc" /><div className="khung hai doan giua">
      <div><h1>Về An D.nima</h1><p className="lon">An D.nima kết nối yếu tố tâm lý với giá trị văn hóa Việt.</p><p>Mỗi sản phẩm là một cách chăm sóc tinh thần, đồng thời là một câu chuyện lịch sử, một biểu tượng của sự bình an và niềm tự hào dân tộc.</p></div>
      <img src={anh("thap-xanh.jpg")} alt="Người thợ nâng một tầng nến Tháp Rùa màu xanh" />
    </div></section><NguSac />
    <section className="khung doan"><h2>Điều An theo đuổi</h2><div className="ba">
      <div><h3>Làm bằng tay</h3><p>Từng sản phẩm được hoàn thiện thủ công, nên mỗi cây nến có một chút riêng.</p></div>
      <div><h3>Kể chuyện Việt</h3><p>Tháp Rùa, hoa sen, lá dứa, sữa gạo. An chọn những hình ảnh và mùi hương người Việt đã quen.</p></div>
      <div><h3>Tâm lý và nghệ thuật</h3><p>An tin một mùi hương quen có thể mở ra một ký ức, và một ngọn lửa nhỏ đủ để ta ngồi lại với mình.</p></div>
    </div></section>
    <section className="nen-hong"><div className="khung hai doan giua"><img src={anh("hop-qua.jpg")} alt="Hộp quà trắng in hoa sen và Tháp Rùa ánh vàng" loading="lazy" />
      <div><h2>Mây và sóng trên trang này</h2><p>Mây cuộn và sóng nước được vẽ mới, phỏng theo hoa văn cổ thường gặp trên áo Nhật Bình, trang phục của phụ nữ quyền quý thời Nguyễn. Dải năm màu ở đầu trang gợi lại những sọc màu nơi tay áo.</p></div></div></section>
  </>
);

const buoc = [
  ["Lần đốt đầu tiên", "Đốt tới khi mặt sáp chảy đều ra sát thành hũ. Nếu tắt sớm, những lần sau nến dễ cháy lõm ở giữa."],
  ["Cắt bấc trước mỗi lần đốt", "Giữ bấc còn khoảng 5 mm. Bấc dài làm lửa cao, nhiều khói và ám muội lên thành hũ."],
  ["Đốt tối đa 4 giờ một lần", "Sau đó để nến nguội hẳn rồi mới đốt lại. Hũ quá nóng có thể nứt."],
  ["Đậy nắp khi không dùng", "Cất nơi khô mát, tránh nắng trực tiếp để mùi hương giữ được lâu."],
];
export const TrangTimHieu = () => (
  <>
    <section className="nen-xanh"><div className="khung hai doan giua"><div><h1>Tìm hiểu về nến thơm</h1><p className="lon">Mùi hương tác động đến cảm xúc ra sao, và dùng nến thế nào cho bền, thơm và an toàn.</p></div><img src={anh("thap-tang.jpg")} alt="Hai tầng nến bấc gỗ nhìn từ trên xuống" /></div></section>
    <section className="khung doan"><h2>Mùi hương và sức khỏe tinh thần</h2><DanhSachBai /></section>
    <section className="khung doan"><h2>Đốt nến đúng cách</h2><div className="buoc">{buoc.map(([t, m]) => <div key={t}><h3>{t}</h3><p>{m}</p></div>)}</div></section>
    <section className="nen-la"><div className="khung doan"><h2>Một cây nến dùng được bao nhiêu tối?</h2><TinhGio /></div></section>
    <section className="khung hai doan">
      <div><h2>Chọn mùi theo không gian</h2><p>Phòng nhỏ hợp với mùi nhẹ như hoa linh lan. Phòng khách rộng có thể dùng mùi đậm hơn như hoa huệ. Hương gỗ hợp với góc đọc sách, trái cây hợp với buổi gặp bạn bè.</p><p><Link href="/san-pham">Xem mô tả từng mùi</Link></p></div>
      <div className="luu-y"><h2>An toàn khi dùng</h2><ul><li>Không để nến cháy khi bạn ngủ hoặc ra khỏi phòng.</li><li>Đặt trên mặt phẳng chịu nhiệt, xa rèm cửa, giấy và gió.</li><li>Để xa tầm tay trẻ em và thú cưng.</li><li>Mở cửa cho thoáng. Ngừng dùng nếu thấy khó chịu.</li><li>Ngừng đốt khi sáp còn khoảng 1 cm dưới đáy.</li></ul></div>
    </section>
  </>
);

export const TrangLienHe = () => (
  <section className="nen-la cao"><MayXanh kieu="goc" /><div className="khung hai doan giua">
    <div><h1>Liên hệ</h1><p className="lon">Cần chọn mùi, đặt quà số lượng nhiều hay làm theo yêu cầu, bạn cứ nhắn An.</p><div className="hang"><a className="nut" href={lienHe.zalo}>Nhắn Zalo cho An</a> <a className="nut phu" href={chiDuong} target="_blank" rel="noopener">Chỉ đường trên Google Maps</a></div></div>
    <dl><div><dt>Điện thoại, Zalo</dt><dd><a href={lienHe.tel}>{lienHe.dienThoai}</a></dd></div><div><dt>Email</dt><dd><a href={`mailto:${lienHe.email}`}>{lienHe.email}</a></dd></div><div><dt>Địa chỉ</dt><dd><a href={chiDuong} target="_blank" rel="noopener">{lienHe.diaChi}</a></dd></div></dl>
  </div></section>
);

export const TrangRiengTu = () => (
  <div className="khung trang hep"><h1>Quyền riêng tư</h1>
    <h2>Giỏ hàng và đơn hàng</h2><p>Giỏ hàng chỉ lưu trong trình duyệt của bạn. Tên, số điện thoại và địa chỉ không được gửi tới website. Chúng chỉ tới An khi bạn tự dán đơn vào Zalo.</p>
    <h2>Trợ lý AI</h2><p>Khi trợ lý AI hoạt động, tin nhắn bạn nhập được gửi tới Anthropic, nhà cung cấp AI có máy chủ ở nước ngoài, để tạo câu trả lời. Website không lưu nội dung trò chuyện. Vui lòng không nhập thông tin riêng tư.</p>
    <h2>Yêu cầu của bạn</h2><p>Để hỏi hoặc yêu cầu xóa thông tin đã gửi cho An, viết tới {lienHe.email}.</p></div>
);
