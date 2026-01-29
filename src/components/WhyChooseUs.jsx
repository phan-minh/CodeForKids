import { Box, Typography, Grid } from '@mui/material'
import SchoolIcon from '@mui/icons-material/School'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import TranslateIcon from '@mui/icons-material/Translate'
import PsychologyIcon from '@mui/icons-material/Psychology'
import GroupsIcon from '@mui/icons-material/Groups'

const features = [
  {
    icon: <TranslateIcon sx={{ fontSize: 56, color: 'primary.main' }} />,
    title: 'Dạy bằng tiếng Anh 100%',
    desc: 'Toàn bộ chương trình giảng dạy bằng tiếng Anh, giúp con vừa học lập trình vừa nâng cao ngoại ngữ tự nhiên trong môi trường thực hành.',
  },
  {
    icon: <PsychologyIcon sx={{ fontSize: 56, color: 'secondary.main' }} />,
    title: 'Rèn luyện kỹ năng mềm',
    desc: 'Song song với coding, con được phát triển tư duy phản biện, làm việc nhóm, thuyết trình và giải quyết vấn đề — nền tảng cho tương lai.',
  },
  {
    icon: <SchoolIcon sx={{ fontSize: 56, color: 'primary.light' }} />,
    title: 'Chương trình chuẩn quốc tế',
    desc: 'Giáo trình và phương pháp tiên tiến, giảng viên chuyên nghiệp trực tiếp hỗ trợ. Lộ trình, hình thức học (online/offline) — phụ huynh và học viên chủ động lựa chọn.',
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 56, color: 'secondary.dark' }} />,
    title: 'Lớp học nhỏ, tương tác cao',
    desc: 'Mỗi lớp tối đa 12 học viên, đảm bảo thời lượng tương tác và thực hành. Con được rèn kỹ năng mềm và trình bày ý tưởng trong từng buổi học.',
  },
]

export default function WhyChooseUs() {
  return (
    <Box id="ve-chung-toi" sx={{ py: 8, px: 2, bgcolor: 'background.default' }}>
      <Box sx={{ maxWidth: 1000, mx: 'auto', textAlign: 'left' }}>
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
          Lý do nên chọn CodeKids
        </Box>
        <Typography
          variant="h4"
          sx={{
            color: 'grey.900',
            fontWeight: 700,
            mb: 1,
            fontSize: { xs: '1.5rem', md: '1.75rem' },
          }}
        >
          <Box
            component="span"
            sx={{
              color: 'primary.main',
              borderBottom: '3px solid',
              borderColor: 'primary.main',
              px: 0.5,
            }}
          >
            CodeKids
          </Box>
          {' cùng con kiến thiết tương lai'}
        </Typography>
        <Typography sx={{ color: 'grey.700', mb: 4, maxWidth: 640 }}>
          Học lập trình bằng tiếng Anh, kèm rèn luyện kỹ năng mềm — CodeKids giúp con vừa giỏi code vừa tự tin giao tiếp và làm việc nhóm.
        </Typography>

        <Grid container spacing={3}>
          {features.map((f, i) => (
            <Grid item xs={12} md={6} key={i}>
              <Box
                sx={{
                  p: 3,
                  bgcolor: 'white',
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'grey.200',
                  height: '100%',
                }}
              >
                <Box sx={{ mb: 2 }}>{f.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'grey.900', mb: 1 }}>
                  {f.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'grey.600' }}>
                  {f.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  )
}
