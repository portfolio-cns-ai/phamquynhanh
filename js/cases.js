const dossier = {
  student: {
    name: "Phạm Quỳnh Anh",
    id: "24061498",
    school: "Trường Đại học Luật, Đại học Quốc gia Hà Nội",
    classCode: "VNU 1001_E252033",
    field: "Luật"
  },
  briefs: [
    {
      code: "01",
      title: "Quản lý tệp và thư mục",
      shortTitle: "Quản lý tệp",
      focus: "Tổ chức hồ sơ học tập số",
      pdf: "files/case-01.pdf",
      sourceFile: "Bài Tập Thực Hành Tin Học Cơ Sở 1- Phạm Quỳnh Anh 24061498-đã nén.pdf",
      emphasis: false,
      tags: ["Mục tiêu", "Quá trình", "Kết quả", "Bài học", "Ứng dụng"],
      excerpt:
        "Thực hành tạo, đổi tên, sao chép, di chuyển, xóa và khôi phục dữ liệu để hình thành nền tảng quản lý tài liệu học tập.",
      sections: {
        "Mục tiêu":
          "Rèn luyện kỹ năng quản lý tệp và thư mục trên máy tính, bao gồm tạo thư mục, tạo tệp, đổi tên, sao chép, di chuyển, xóa và khôi phục dữ liệu.",
        "Tóm tắt quá trình":
          "Sinh viên thực hành trên File Explorer, tạo thư mục cá nhân, tạo và đổi tên tệp, tạo thư mục con, sao chép, di chuyển, xóa tệp và khôi phục từ thùng rác. Quá trình được ghi lại bằng hình ảnh minh chứng.",
        "Kết quả":
          "Hoàn thành chuỗi thao tác quản lý tệp cơ bản, hình thành cách tổ chức dữ liệu học tập rõ ràng và thuận tiện cho việc lưu trữ bài tập.",
        "Bài học":
          "Quản lý tệp là nền tảng của học tập số. Khi dữ liệu được tổ chức tốt, người học giảm nguy cơ thất lạc tài liệu và dễ kiểm soát tiến độ học tập.",
        "Ứng dụng thực tế":
          "Sinh viên Luật thường làm việc với nhiều văn bản pháp luật, án lệ, bài đọc, ghi chú và tài liệu tham khảo. Kỹ năng tổ chức thư mục giúp tra cứu và xử lý hồ sơ học thuật hiệu quả hơn."
      }
    },
    {
      code: "02",
      title: "Tìm kiếm và đánh giá thông tin pháp lý",
      shortTitle: "Thông tin pháp lý",
      focus: "Quyền thừa kế theo pháp luật",
      pdf: "files/case-02.pdf",
      sourceFile: "Bài 2 - Phạm Quỳnh Anh- 24061498.pdf",
      emphasis: true,
      tags: ["Nguồn pháp lý", "Đánh giá", "BLDS 2015", "Tranh chấp"],
      excerpt:
        "Tìm kiếm và đánh giá tài liệu học thuật cho chủ đề thực trạng thực hiện quyền thừa kế theo pháp luật tại Việt Nam.",
      sections: {
        "Mục tiêu":
          "Tìm kiếm và đánh giá thông tin học thuật phục vụ chủ đề “Đánh giá thực trạng thực hiện quyền thừa kế theo pháp luật tại Việt Nam”.",
        "Tóm tắt quá trình":
          "Sinh viên xác định nhu cầu thông tin, sử dụng các từ khóa như “Quyền thừa kế”, “Bộ luật Dân sự 2015”, “Thừa kế theo pháp luật”, “Tranh chấp thừa kế”. Các nguồn được tìm từ Google Scholar, Tạp chí Tòa án nhân dân, Tạp chí Luật học và thư viện số đại học.",
        "Kết quả":
          "Sinh viên đánh giá được độ tin cậy của nguồn dựa trên tính cập nhật, mức độ phù hợp, độ tin cậy, tính chính xác và mục đích học thuật. Danh mục tài liệu tham khảo liên quan đến quyền thừa kế và Bộ luật Dân sự được tổng hợp.",
        "Bài học":
          "Thông tin pháp lý cần được kiểm chứng bằng nguồn chính thống và học thuật. Bài viết cá nhân trên Internet không thể thay thế bài báo khoa học, văn bản pháp luật hoặc tài liệu chuyên ngành.",
        "Ứng dụng thực tế":
          "Kỹ năng này hỗ trợ tra cứu văn bản pháp luật, xây dựng luận điểm pháp lý, đọc tài liệu nghiên cứu và xử lý các bài tập tình huống trong môn Luật Dân sự."
      }
    },
    {
      code: "03",
      title: "Viết prompt và tóm tắt văn bản pháp lý",
      shortTitle: "Prompt pháp lý",
      focus: "Mang thai hộ tại Việt Nam",
      pdf: "files/case-03.pdf",
      sourceFile: "Bài 3- Phạm Quỳnh Anh - 24061498.pdf",
      emphasis: true,
      tags: ["Prompt", "Gemini", "ChatGPT", "Văn bản luật"],
      excerpt:
        "Sử dụng AI để tóm tắt, phân tích và so sánh kết quả đối với chủ đề hạn chế, bất cập trong chế định mang thai hộ.",
      sections: {
        "Mục tiêu":
          "Rèn luyện kỹ năng sử dụng AI để tóm tắt, phân tích và so sánh kết quả đối với văn bản pháp lý, cụ thể là chủ đề hạn chế, bất cập trong chế định mang thai hộ tại Việt Nam.",
        "Tóm tắt quá trình":
          "Sinh viên sử dụng Gemini và ChatGPT để tóm tắt văn bản pháp lý về mang thai hộ. Nội dung tập trung vào các bất cập như mâu thuẫn giữa Luật Hôn nhân và Gia đình 2014 với Nghị định 10/2015/NĐ-CP, điều kiện mang thai hộ, khái niệm mục đích nhân đạo và rủi ro thương mại hóa.",
        "Kết quả":
          "Sinh viên lập bảng so sánh giữa Gemini và ChatGPT. Gemini được đánh giá mạnh về bám sát văn bản, cấu trúc báo cáo pháp lý và độ chính xác học thuật; ChatGPT có ưu điểm diễn đạt tự nhiên, dễ đọc nhưng cần kiểm tra lại khi xử lý văn bản pháp luật dài.",
        "Bài học":
          "AI có thể hỗ trợ tóm tắt văn bản pháp lý, nhưng người học phải kiểm tra lại điều luật, nghị định và thuật ngữ. Không được coi đầu ra của AI là căn cứ pháp lý cuối cùng.",
        "Ứng dụng thực tế":
          "Kỹ năng viết prompt giúp sinh viên tóm tắt văn bản, so sánh quy định, nhận diện bất cập pháp luật và chuẩn bị dàn ý nghiên cứu nhanh hơn, nhưng vẫn cần đối chiếu với nguồn luật chính thức."
      }
    },
    {
      code: "04",
      title: "Hợp tác và quản lý dự án số",
      shortTitle: "Quản lý dự án",
      focus: "Cộng tác nhóm Luật Dân sự",
      pdf: "files/case-04.pdf",
      sourceFile: "Báo cáo cá nhân - bài 4.pdf",
      emphasis: false,
      tags: ["Trello", "Slack", "Google Drive", "Google Meet"],
      excerpt:
        "Tổ chức không gian làm việc số cho dự án nhóm, quản lý nhiệm vụ, tài liệu và kênh giao tiếp thống nhất.",
      sections: {
        "Mục tiêu":
          "Rèn luyện kỹ năng sử dụng công cụ cộng tác trực tuyến để quản lý dự án nhóm chủ đề Luật Dân sự.",
        "Tóm tắt quá trình":
          "Sinh viên sử dụng Trello để quản lý nhiệm vụ, Slack để xây dựng hồ sơ giao tiếp chuyên nghiệp, Google Docs/Drive để chia sẻ tài liệu và Google Meet để họp nhóm. Công việc được phân loại bằng nhãn ưu tiên và cập nhật định kỳ.",
        "Kết quả":
          "Nhóm tổ chức được không gian làm việc số, giảm trôi thông tin bằng cách ghim tin nhắn, kiểm soát chỉnh sửa trên Google Docs bằng chế độ gợi ý và sử dụng nhắc hạn để hoàn thành nhiệm vụ đúng tiến độ.",
        "Bài học":
          "Làm việc nhóm hiệu quả cần quy trình rõ ràng, kênh giao tiếp thống nhất và quy chuẩn lưu trữ tài liệu. Công cụ số chỉ hiệu quả khi nhóm có nguyên tắc sử dụng cụ thể.",
        "Ứng dụng thực tế":
          "Trong nghiên cứu vụ việc hoặc chuẩn bị bài thảo luận pháp lý, nhóm cần phối hợp tài liệu, lập luận và nguồn tham khảo. Kỹ năng quản lý dự án số giúp quá trình làm việc có trật tự và giảm sai sót."
      }
    },
    {
      code: "05",
      title: "Sáng tạo nội dung với AI: Sống xanh trong kỷ nguyên số",
      shortTitle: "Sống xanh",
      focus: "Truyền thông chính sách môi trường",
      pdf: "files/case-05.pdf",
      sourceFile: "Bài 5 - Phạm Quỳnh ANh.pdf",
      emphasis: false,
      tags: ["AI content", "Infographic", "Môi trường", "Truyền thông"],
      excerpt:
        "Xây dựng bài blog và infographic về rác thải điện tử, kết hợp nghiên cứu số liệu, tạo hình ảnh và biên tập nội dung.",
      sections: {
        "Mục tiêu":
          "Thực hành sử dụng AI để xây dựng chiến dịch truyền thông đa phương tiện về rác thải điện tử và lối sống bền vững.",
        "Tóm tắt quá trình":
          "Sinh viên sử dụng Gemini để nghiên cứu số liệu và lập cấu trúc bài blog, dùng công cụ tạo hình ảnh để tạo ảnh bìa nghệ thuật với ý tưởng bảng mạch hình chiếc lá, và dùng Canva AI để thiết kế infographic hướng dẫn thực hành.",
        "Kết quả":
          "Dự án tạo được bài blog chuyên sâu và infographic về rác thải điện tử. Nội dung ban đầu từ AI được chỉnh sửa lại để gần gũi hơn với giới trẻ, đồng thời bổ sung yếu tố truyền thông trực quan.",
        "Bài học":
          "AI giúp tăng tốc quá trình lên ý tưởng và tạo nội dung, nhưng sản phẩm cuối cùng cần con người biên tập, điều chỉnh giọng văn và kiểm tra độ phù hợp với đối tượng tiếp nhận.",
        "Ứng dụng thực tế":
          "Chủ đề sống xanh gắn với pháp luật môi trường, trách nhiệm xã hội và truyền thông chính sách. Sinh viên Luật có thể dùng kỹ năng này để xây dựng nội dung phổ biến pháp luật, nâng cao nhận thức cộng đồng và truyền thông về bảo vệ môi trường."
      }
    },
    {
      code: "06",
      title: "AI có trách nhiệm trong đào tạo Luật học",
      shortTitle: "AI có trách nhiệm",
      focus: "Liêm chính học thuật",
      pdf: "files/case-06.pdf",
      sourceFile: "Bài 6.pdf",
      emphasis: true,
      tags: ["Minh bạch", "Kiểm chứng", "Bảo mật", "Đạo đức"],
      excerpt:
        "Phân tích thực trạng sử dụng AI trong đào tạo Luật học và xây dựng bộ nguyên tắc cá nhân khi dùng AI.",
      sections: {
        "Mục tiêu":
          "Phân tích thực trạng và xây dựng bộ nguyên tắc sử dụng AI trong đào tạo Luật học tại Việt Nam.",
        "Tóm tắt quá trình":
          "Sinh viên nghiên cứu chính sách học thuật, phân tích cách sử dụng AI trong học tập, thử nghiệm nhiệm vụ tóm tắt điểm mới của Luật Bảo vệ môi trường 2020, sau đó kiểm chứng lại bằng văn bản luật gốc và bổ sung điều khoản cụ thể.",
        "Kết quả":
          "Sinh viên nhận diện các vấn đề đạo đức như ranh giới giữa hỗ trợ và gian lận, sở hữu trí tuệ, tác động đến kỹ năng nghiên cứu hồ sơ gốc và nguy cơ ảo giác thông tin pháp lý. Bộ nguyên tắc cá nhân gồm trung thực, kiểm chứng, minh bạch, bảo mật và không phụ thuộc hoàn toàn vào AI.",
        "Bài học":
          "AI có thể hỗ trợ tóm tắt và gợi ý cấu trúc, nhưng người học Luật phải chịu trách nhiệm về tính chính xác, điều khoản, nguồn trích dẫn và lập luận pháp lý.",
        "Ứng dụng thực tế":
          "Sử dụng AI có trách nhiệm giúp sinh viên tiết kiệm thời gian nghiên cứu nhưng vẫn duy trì tư duy độc lập, khả năng kiểm chứng và chuẩn mực liêm chính học thuật."
      }
    },
    {
      code: "07",
      title: "Tự động hóa quy trình số với Zapier",
      shortTitle: "Zapier",
      focus: "Tối ưu quy trình câu lạc bộ",
      pdf: "files/case-07.pdf",
      sourceFile: "bài 7.pdf",
      emphasis: false,
      tags: ["Zapier", "Google Forms", "Gmail", "Automation"],
      excerpt:
        "Tìm hiểu cách kết nối Google Forms và Gmail để tự động hóa quy trình nhận đăng ký và phản hồi thành viên.",
      sections: {
        "Mục tiêu":
          "Tìm hiểu lợi ích của tự động hóa trong quản lý câu lạc bộ thông qua việc kết nối Google Forms và Gmail bằng Zapier.",
        "Tóm tắt quá trình":
          "Sinh viên phân tích cách tự động hóa quy trình nhận đăng ký thành viên, gửi email chào mừng và đề xuất thêm các ý tưởng tự động hóa như đồng bộ dữ liệu thành viên vào Google Sheets/Notion và gửi cảnh báo thời gian thực qua Telegram hoặc Slack.",
        "Kết quả":
          "Sinh viên nhận diện được vai trò của tự động hóa trong việc tiết kiệm thời gian, giảm thao tác thủ công, tăng độ chính xác và cải thiện trải nghiệm của thành viên mới.",
        "Bài học":
          "Tự động hóa không chỉ là công cụ kỹ thuật mà còn là cách tối ưu quy trình quản lý. Khi được thiết kế hợp lý, hệ thống có thể vận hành liên tục 24/7 và giảm phụ thuộc vào nhân sự trực tiếp.",
        "Ứng dụng thực tế":
          "Trong môi trường pháp lý, tự động hóa có thể hỗ trợ quản lý biểu mẫu, phân loại yêu cầu tư vấn, gửi phản hồi xác nhận, nhắc lịch nộp hồ sơ và tổ chức dữ liệu khách hàng hoặc thành viên câu lạc bộ pháp luật."
      }
    }
  ],
  outcomes: [
    {
      title: "Những gì đã học được",
      text:
        "Qua 7 bài tập, sinh viên học được cách quản lý tài liệu số, tìm kiếm thông tin pháp lý, viết prompt, hợp tác trực tuyến, sáng tạo nội dung bằng AI, sử dụng AI có trách nhiệm và nhận biết tiềm năng tự động hóa quy trình."
    },
    {
      title: "Kỹ năng đã cải thiện",
      text:
        "Các kỹ năng được cải thiện gồm tổ chức tài liệu, tra cứu nguồn pháp lý, đánh giá độ tin cậy, tư duy phản biện, soạn prompt, làm việc nhóm, truyền thông nội dung và thiết kế quy trình số."
    },
    {
      title: "Khó khăn gặp phải",
      text:
        "Khó khăn chính là phân biệt nguồn pháp lý đáng tin cậy, kiểm tra lại nội dung do AI tạo ra, tránh dùng sai điều luật, quản lý thông tin nhóm và thiết kế quy trình tự động hóa phù hợp."
    },
    {
      title: "Cách khắc phục",
      text:
        "Sinh viên khắc phục bằng cách đối chiếu nhiều nguồn, ưu tiên văn bản pháp luật chính thức, kiểm tra lại đầu ra của AI, chuẩn hóa cách lưu trữ tài liệu và đặt quy tắc rõ ràng khi làm việc nhóm."
    },
    {
      title: "Định hướng áp dụng",
      text:
        "Các kỹ năng này có thể áp dụng vào nghiên cứu pháp lý, chuẩn bị bài thảo luận, truyền thông pháp luật, quản lý tài liệu học thuật và sử dụng công nghệ để tối ưu quy trình học tập."
    },
    {
      title: "Liên hệ với lĩnh vực Luật",
      text:
        "Portfolio cho thấy công cụ số và AI có thể hỗ trợ học tập hiệu quả nếu được sử dụng có kiểm chứng. Điều quan trọng là giữ tư duy pháp lý độc lập, trích dẫn đúng nguồn và chịu trách nhiệm với mọi lập luận."
    }
  ]
};
