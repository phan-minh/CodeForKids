import { useState } from 'react'
import { Box, Typography, Card, Avatar } from '@mui/material'
import IconButton from '@mui/material/IconButton'
import ChevronLeft from '@mui/icons-material/ChevronLeft'
import ChevronRight from '@mui/icons-material/ChevronRight'
import FormatQuote from '@mui/icons-material/FormatQuote'
import StarIcon from '@mui/icons-material/Star'
import StarBorderIcon from '@mui/icons-material/StarBorder'

const testimonials = [
  {
    name: 'Nguyễn Minh An',
    role: 'Phụ huynh học sinh lớp 3',
    level: 'Cấp 1 - Scratch',
    rating: 4.5,
    text: 'Con học bằng tiếng Anh nên vừa biết code vừa cải thiện ngoại ngữ. Giáo viên hỗ trợ kịp thời, con nhớ bài lâu và bắt nhịp tốt.',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
  },
  {
    name: 'Trần Thị Hương',
    role: 'Phụ huynh học sinh lớp 6',
    level: 'Cấp 2 - Python',
    rating: 5,
    text: 'Sau khóa học con tự làm game và thuyết trình bằng tiếng Anh trước lớp. CodeKids giúp con vừa logic vừa tự tin giao tiếp và kỹ năng mềm rõ rệt.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
  },
  {
    name: 'Lê Văn Đức',
    role: 'Phụ huynh học sinh lớp 5',
    level: 'Cấp 1 - Block',
    rating: 4,
    text: 'Lớp nhỏ, học 100% tiếng Anh, con được rèn làm việc nhóm và thuyết trình. Con tiến bộ từng tuần và rất thích "làm game" mỗi cuối tuần.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  },
  {
    name: 'Phạm Thu Hà',
    role: 'Phụ huynh học sinh lớp 7',
    level: 'Cấp 2 - Web cơ bản',
    rating: 4.5,
    text: 'Chương trình dạy bằng tiếng Anh, kèm soft skills. Con tự tin thuyết trình sản phẩm trước lớp và bạn bè, kỹ năng mềm tiến bộ rõ.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
  },
  {
    name: 'Hoàng Minh Tuấn',
    role: 'Phụ huynh học sinh lớp 4',
    level: 'Cấp 1 - Scratch',
    rating: 5,
    text: 'Học coding bằng tiếng Anh và được rèn kỹ năng mềm từ nhỏ. Con về nhà khoe "con làm được game rồi mẹ ơi!" — cảm ơn CodeKids.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const t = testimonials[index]

  return (
    <Box sx={{ py: 8, px: 2, bgcolor: '#f5f7fa' }}>
      <Box sx={{ maxWidth: 900, mx: 'auto', textAlign: 'center' }}>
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
        <Typography variant="h4" sx={{ color: 'grey.900', fontWeight: 700, mb: 4 }}>
          Phụ huynh & học viên nói gì về{' '}
          <Box component="span" sx={{ color: 'primary.main', borderBottom: '2px solid', borderColor: 'primary.main' }}>
            CodeKids
          </Box>
          ?
        </Typography>

        <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton
            onClick={() => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1))}
            sx={{
              border: '1px solid',
              borderColor: 'primary.main',
              color: 'primary.main',
              '&:hover': { bgcolor: 'primary.main', color: 'white' },
            }}
          >
            <ChevronLeft />
          </IconButton>

          <Card
            elevation={2}
            sx={{
              flex: 1,
              borderRadius: 3,
              overflow: 'visible',
              p: 3,
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { sm: 'center' },
              gap: 3,
              textAlign: 'left',
              position: 'relative',
            }}
          >
            <Box sx={{ position: 'relative', flexShrink: 0 }}>
              <Avatar
                src={t.avatar}
                alt={t.name}
                sx={{
                  width: 120,
                  height: 120,
                  border: '3px solid',
                  borderColor: 'primary.light',
                }}
              />
            </Box>
            <Box sx={{ flex: 1, position: 'relative' }}>
              <FormatQuote
                sx={{
                  position: 'absolute',
                  top: -8,
                  right: 8,
                  fontSize: 64,
                  color: 'primary.light',
                  opacity: 0.5,
                }}
              />
              <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, mb: 0.5 }}>
                {t.level}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Typography variant="body2" sx={{ color: 'grey.700' }}>
                  Tuyệt vời
                </Typography>
                <Box sx={{ display: 'flex', color: 'secondary.main', gap: 0.25 }}>
                  {[1, 2, 3, 4, 5].map((i) =>
                    i <= Math.round(t.rating) ? (
                      <StarIcon key={i} sx={{ fontSize: 18 }} />
                    ) : (
                      <StarBorderIcon key={i} sx={{ fontSize: 18 }} />
                    )
                  )}
                </Box>
              </Box>
              <Typography sx={{ color: 'grey.800', mb: 2, pr: 4 }}>{t.text}</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'grey.900' }}>
                {t.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'grey.600' }}>
                {t.role}
              </Typography>
            </Box>
          </Card>

          <IconButton
            onClick={() => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1))}
            sx={{
              border: '1px solid',
              borderColor: 'primary.main',
              color: 'primary.main',
              '&:hover': { bgcolor: 'primary.main', color: 'white' },
            }}
          >
            <ChevronRight />
          </IconButton>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
          {testimonials.map((_, i) => (
            <Box
              key={i}
              onClick={() => setIndex(i)}
              sx={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                bgcolor: i === index ? 'primary.main' : 'grey.300',
                border: i === index ? 'none' : '1px solid',
                borderColor: 'primary.main',
                cursor: 'pointer',
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  )
}
