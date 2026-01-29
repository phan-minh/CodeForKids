import { useState } from 'react'
import { Box, Typography, List, ListItem, ListItemIcon, ListItemText, Button, Card, CardContent } from '@mui/material'
import ChevronRightIcon from '@mui/icons-material/ChevronRight'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

const levels = [
  { id: 'so-cap', label: 'Khóa học sơ cấp (Cấp 1)' },
  { id: 'trung-cap', label: 'Khóa học trung cấp (Cấp 2)' },
  { id: 'nang-cao', label: 'Khóa học nâng cao' },
  { id: 'luyen-thi', label: 'Luyện thi chứng chỉ' },
  { id: 'tu-van', label: 'Tư vấn thi đấu & dự án' },
]

const modules = [
  { id: 'L1', label: 'Level 1' },
  { id: 'L2', label: 'Level 2' },
]

// Mỗi khóa + mỗi level có nội dung riêng (mô tả, mục tiêu, ảnh)
const courseContent = {
  'so-cap': {
    image: 'https://picsum.photos/seed/training-cap1/400/280',
    L1: {
      description:
        'Chương trình lập trình cho trẻ bắt đầu (cấp 1), giảng dạy bằng tiếng Anh và lồng ghép rèn luyện kỹ năng mềm. Học qua giao diện kéo-thả, game và dự án nhỏ, giúp con làm quen tư duy logic, sáng tạo và thuyết trình trong môi trường vui vẻ, an toàn.',
      objectives: [
        'Học bằng tiếng Anh: làm quen giao diện kéo-thả (Scratch/Blockly), tạo hình ảnh động đơn giản.',
        'Hiểu khái niệm vòng lặp, điều kiện và sự kiện qua các mini game (English).',
        'Hoàn thành ít nhất 2 dự án nhỏ: game hoặc câu chuyện tương tác.',
        'Rèn kỹ năng mềm: trình bày và chia sẻ sản phẩm trước lớp bằng tiếng Anh.',
      ],
    },
    L2: {
      description:
        'Level 2 của khóa sơ cấp: con tiếp tục nâng cao với Scratch/Blockly, học thêm biến, hàm và dự án phức tạp hơn. Vẫn 100% tiếng Anh và rèn kỹ năng làm việc nhóm, thuyết trình.',
      objectives: [
        'Sử dụng biến và danh sách trong Scratch/Blockly (English).',
        'Tạo hàm đơn giản, tái sử dụng code trong dự án.',
        'Hoàn thành 2–3 dự án game/ứng dụng tương tác.',
        'Thuyết trình và phản biện sản phẩm bằng tiếng Anh trước lớp.',
      ],
    },
  },
  'trung-cap': {
    image: 'https://picsum.photos/seed/training-cap2/400/280',
    L1: {
      description:
        'Khóa lập trình trung cấp (cấp 2) dạy bằng tiếng Anh, bắt đầu với Python hoặc Web cơ bản. Con học cú pháp thật, tư duy thuật toán và kỹ năng mềm: giao tiếp, làm việc nhóm, thuyết trình.',
      objectives: [
        'Làm quen Python hoặc HTML/CSS cơ bản (giảng dạy 100% tiếng Anh).',
        'Hiểu biến, kiểu dữ liệu, câu lệnh điều kiện và vòng lặp.',
        'Hoàn thành dự án nhỏ: script hoặc trang web tĩnh.',
        'Rèn kỹ năng mềm: trình bày code và ý tưởng bằng tiếng Anh.',
      ],
    },
    L2: {
      description:
        'Level 2 trung cấp: con đi sâu hơn vào Python (hàm, list, dict) hoặc JavaScript cơ bản. Dự án thực tế và thuyết trình nhóm bằng tiếng Anh.',
      objectives: [
        'Viết hàm, sử dụng list/dict (Python) hoặc DOM cơ bản (JS).',
        'Đọc và xử lý file, hoặc tương tác form trên web.',
        'Hoàn thành 1–2 dự án có tính ứng dụng.',
        'Làm việc nhóm và thuyết trình dự án bằng tiếng Anh.',
      ],
    },
  },
  'nang-cao': {
    image: 'https://picsum.photos/seed/training-nangcao/400/280',
    L1: {
      description:
        'Khóa nâng cao: lập trình game 2D, ứng dụng web hoặc dự án IoT cơ bản. Giảng dạy bằng tiếng Anh, kèm rèn kỹ năng quản lý dự án và thuyết trình chuyên nghiệp.',
      objectives: [
        'Thiết kế và lập trình game 2D hoặc web app đơn giản (English).',
        'Áp dụng OOP, cấu trúc dữ liệu cơ bản trong dự án.',
        'Hoàn thành 1 dự án game hoặc web có đầy đủ tính năng.',
        'Rèn kỹ năng mềm: quản lý thời gian, thuyết trình và phản biện.',
      ],
    },
    L2: {
      description:
        'Level 2 nâng cao: dự án tổng hợp, tích hợp API hoặc đồ họa/phần cứng. Con học quy trình phát triển sản phẩm và thuyết trình bằng tiếng Anh.',
      objectives: [
        'Tích hợp API hoặc thư viện đồ họa/âm thanh vào dự án.',
        'Làm việc theo quy trình: phân tích → thiết kế → code → test.',
        'Hoàn thành 1 dự án portfolio có thể demo.',
        'Thuyết trình và bảo vệ dự án bằng tiếng Anh.',
      ],
    },
  },
  'luyen-thi': {
    image: 'https://picsum.photos/seed/training-luyenthi/400/280',
    L1: {
      description:
        'Luyện thi chứng chỉ lập trình (ví dụ: Scratch, Python, hoặc Olympic Tin học trẻ). Ôn luyện bằng tiếng Anh, kết hợp rèn kỹ năng làm bài thi và quản lý áp lực.',
      objectives: [
        'Nắm cấu trúc đề và dạng bài thi chứng chỉ (English).',
        'Luyện giải bài tập theo chuẩn thi, quản lý thời gian.',
        'Làm đề thi thử và nhận phản hồi từ giáo viên.',
        'Rèn kỹ năng mềm: bình tĩnh, tập trung và thuyết trình ý tưởng giải.',
      ],
    },
    L2: {
      description:
        'Level 2 luyện thi: nâng cao độ khó, mô phỏng đề thi thật và kỹ năng trình bày lời giải bằng tiếng Anh.',
      objectives: [
        'Giải các bài nâng cao, tối ưu thuật toán.',
        'Làm full đề thi thử trong thời gian quy định.',
        'Trình bày lời giải và tư duy bằng tiếng Anh.',
        'Tự đánh giá và lên kế hoạch ôn tập.',
      ],
    },
  },
  'tu-van': {
    image: 'https://picsum.photos/seed/training-tuvan/400/280',
    L1: {
      description:
        'Tư vấn thi đấu lập trình và dự án: hướng dẫn con tham gia cuộc thi, hackathon hoặc dự án cộng đồng. Hỗ trợ bằng tiếng Anh, rèn kỹ năng làm việc nhóm và thuyết trình.',
      objectives: [
        'Hiểu quy trình thi đấu, hackathon và cách chuẩn bị (English).',
        'Xây dựng ý tưởng dự án và kế hoạch thực hiện.',
        'Thực hành pitch và trình bày ý tưởng bằng tiếng Anh.',
        'Rèn kỹ năng mềm: teamwork, giao tiếp và giải quyết xung đột.',
      ],
    },
    L2: {
      description:
        'Level 2 tư vấn: đồng hành con trong cuộc thi hoặc dự án thực tế, hỗ trợ hoàn thiện sản phẩm và thuyết trình chuyên nghiệp.',
      objectives: [
        'Hoàn thiện dự án thi đấu hoặc dự án cộng đồng.',
        'Pitch và bảo vệ dự án trước ban giám khảo (English).',
        'Nhận phản hồi và cải thiện sản phẩm, kỹ năng mềm.',
        'Tự tin tham gia cuộc thi hoặc trình diễn sản phẩm.',
      ],
    },
  },
}

export default function TrainingProgram() {
  const [activeLevel, setActiveLevel] = useState('so-cap')
  const [activeModule, setActiveModule] = useState('L1')

  const content = courseContent[activeLevel]
  const levelContent = content?.[activeModule] || content?.L1

  return (
    <Box id="khoa-hoc" sx={{ py: 8, px: 2, bgcolor: '#e3f2fd', position: 'relative' }}>
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 200,
          background: 'linear-gradient(180deg, rgba(25,118,210,0.15) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
      <Box sx={{ maxWidth: 1100, mx: 'auto', position: 'relative' }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              display: 'inline-block',
              bgcolor: 'secondary.main',
              color: 'grey.900',
              px: 2,
              py: 0.75,
              borderRadius: 2,
              fontWeight: 600,
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: 0.5,
              mb: 2,
            }}
          >
            Chương trình đào tạo
          </Box>
          <Typography variant="h4" sx={{ color: 'grey.900', fontWeight: 700 }}>
            Lộ trình đào tạo tinh gọn tại{' '}
            <Box component="span" sx={{ color: 'primary.main', borderBottom: '2px solid', borderColor: 'primary.main' }}>
              CodeKids
            </Box>
          </Typography>
        </Box>

        <Card elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, minHeight: 420 }}>
              {/* Sidebar */}
              <Box
                sx={{
                  width: { md: 280 },
                  borderRight: { md: '1px solid' },
                  borderColor: 'grey.200',
                  bgcolor: 'grey.50',
                }}
              >
                <List disablePadding>
                  {levels.map((l) => (
                    <ListItem
                      key={l.id}
                      button
                      selected={activeLevel === l.id}
                      onClick={() => setActiveLevel(l.id)}
                      sx={{
                        borderLeft: activeLevel === l.id ? '3px solid' : '3px solid transparent',
                        borderColor: 'primary.main',
                        bgcolor: activeLevel === l.id ? 'action.selected' : 'transparent',
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        {activeLevel === l.id ? (
                          <ChevronRightIcon color="primary" fontSize="small" />
                        ) : null}
                      </ListItemIcon>
                      <ListItemText
                        primary={l.label}
                        primaryTypographyProps={{ fontSize: '0.95rem', fontWeight: activeLevel === l.id ? 600 : 400 }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>

              {/* Content - thay đổi theo khóa + level */}
              <Box sx={{ flex: 1, p: 3, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    {modules.map((m) => (
                      <Button
                        key={m.id}
                        variant={activeModule === m.id ? 'contained' : 'outlined'}
                        size="small"
                        onClick={() => setActiveModule(m.id)}
                        sx={{ borderRadius: 2 }}
                      >
                        {m.label}
                      </Button>
                    ))}
                  </Box>
                  <Typography variant="body1" sx={{ color: 'grey.700', mb: 2 }}>
                    {levelContent?.description}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'grey.900', mb: 1 }}>
                    Mục tiêu khóa học
                  </Typography>
                  <List dense disablePadding>
                    {(levelContent?.objectives || []).map((obj, i) => (
                      <ListItem key={i} disableGutters sx={{ py: 0.25 }}>
                        <ListItemIcon sx={{ minWidth: 28 }}>
                          <CheckCircleIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText primary={obj} primaryTypographyProps={{ variant: 'body2', color: 'grey.700' }} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
                <Box
                  sx={{
                    width: { xs: '100%', md: 220 },
                    height: { xs: 240, md: 280 },
                    borderRadius: 2,
                    overflow: 'hidden',
                    flexShrink: 0,
                    bgcolor: 'grey.200',
                  }}
                >
                  <img
                    src={content?.image}
                    alt={levels.find((l) => l.id === activeLevel)?.label}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  )
}
