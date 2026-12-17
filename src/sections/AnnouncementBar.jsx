import { Link } from "react-router-dom";

const AnnouncementBar = ({ isLoggedIn: isLoggedInProp, userRole = "" }) => {
  const isLoggedIn =
    typeof isLoggedInProp === "boolean"
      ? isLoggedInProp
      : Boolean(localStorage.getItem("ttjobs_token"));
  const normalizedRole = String(userRole || "").toUpperCase();

  if (isLoggedIn && !normalizedRole) {
    return null;
  }

  let ctaTo = "/login";
  let ctaLabel = "Đăng nhập để nhận gợi ý";
  let message =
    "Tạo hành trình tìm việc rõ ràng hơn: đăng nhập để lưu việc làm, theo dõi ứng tuyển và nhận gợi ý phù hợp hơn mỗi ngày.";

  if (isLoggedIn && normalizedRole === "CANDIDATE") {
    ctaTo = "/user/job-needs";
    ctaLabel = "Cập nhật nhu cầu việc làm";
    message =
      "Cập nhật nhu cầu việc làm để TTJobs ưu tiên gợi ý những cơ hội sát kỹ năng, mức lương và địa điểm của bạn.";
  } else if (isLoggedIn && normalizedRole === "RECRUITER") {
    ctaTo = "/recruiter/dashboard";
    ctaLabel = "Đi tới Recruiter Workspace";
    message =
      "Quản lý tin tuyển dụng, lịch phỏng vấn và chấm điểm hồ sơ ứng viên bằng AI trong không gian nhà tuyển dụng.";
  } else if (isLoggedIn && normalizedRole === "ADMIN") {
    ctaTo = "/admin/dashboard";
    ctaLabel = "Đi tới Admin Portal";
    message =
      "Theo dõi kiểm duyệt doanh nghiệp, chiến dịch tuyển dụng và trạng thái vận hành hệ thống AI.";
  }

  return (
    <section className="announcement-bar">
      <div className="announcement-inner">
        <div className="announcement-left">
          <div className="announcement-avatar" />
          <p>{message}</p>
        </div>
        <Link className="announcement-btn" to={ctaTo}>
          {ctaLabel}
          <span className="arrow" />
        </Link>
      </div>
    </section>
  );
};

export default AnnouncementBar;
