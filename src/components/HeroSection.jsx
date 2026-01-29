import { useState } from 'react'
import { Box, Typography, Button, Chip } from '@mui/material'
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft'
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight'
import ExpandMore from '@mui/icons-material/ExpandMore'

const slides = [
  {
    title: 'Chào mừng đến với CodeKids',
    subtitle:
      'Học lập trình bằng tiếng Anh, kết hợp rèn luyện kỹ năng mềm — cùng CodeKids xây dựng hành trình chinh phục coding với trải nghiệm học tập mới mẻ và thú vị.',
    lang: '100% English • Soft skills',
    bgImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&h=1080&fit=crop&q=90',
    overlay: 'linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 50%, transparent 70%)',
  },
  {
    title: 'Lập trình sáng tạo cho trẻ',
    subtitle:
      'Giảng dạy bằng tiếng Anh, song song phát triển tư duy logic, làm việc nhóm và thuyết trình — phù hợp cấp 1 & cấp 2.',
    lang: 'Python & Web',
    bgImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=1080&fit=crop&q=90',
    overlay: 'linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 50%, transparent 70%)',
  },
  {
    title: 'Con tự tin sáng tạo',
    subtitle:
      'Từ block coding đến viết code thật, con vừa học lập trình bằng tiếng Anh vừa rèn kỹ năng mềm: giao tiếp, tư duy phản biện và thuyết trình.',
    lang: 'Game & Ứng dụng',
    bgImage: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1920&h=1080&fit=crop&q=90',
    overlay: 'linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 50%, transparent 70%)',
  },
  {
    title: 'Học mà chơi, chơi mà học',
    subtitle:
      'Môi trường 100% tiếng Anh, giáo viên tận tâm — mỗi buổi học là cơ hội rèn kỹ năng mềm và trải nghiệm vui, bổ ích cho con.',
    lang: 'English + Soft skills',
    bgImage: 'https://picsum.photos/seed/codekids-classroom/1920/1080',
    overlay: 'linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 50%, transparent 70%)',
  },
]

const slideDuration = 600

export default function HeroSection() {
  const [active, setActive] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const goTo = (nextIndex) => {
    if (isAnimating) return
    if (nextIndex === active) return
    setIsAnimating(true)
    setActive(nextIndex)
    setTimeout(() => setIsAnimating(false), slideDuration)
  }

  const goPrev = () => goTo(active === 0 ? slides.length - 1 : active - 1)
  const goNext = () => goTo(active === slides.length - 1 ? 0 : active + 1)

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: 420, md: 520 },
        overflow: 'hidden',
      }}
    >
      {/* 4 background layers with fade animation */}
      {slides.map((slide, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: active === i ? 1 : 0,
            visibility: active === i ? 'visible' : 'hidden',
            transition: `opacity ${slideDuration}ms ease-in-out`,
            zIndex: 0,
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: `url(${slide.bgImage}) center/cover`,
              filter: 'blur(0px)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: slide.overlay,
            }}
          />
        </Box>
      ))}

      {/* Content layer - one box per slide, fade with transition */}
      {slides.map((slide, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            opacity: active === i ? 1 : 0,
            visibility: active === i ? 'visible' : 'hidden',
            transition: `opacity ${slideDuration}ms ease-in-out`,
            zIndex: 1,
          }}
        >
          <Box
            sx={{
              width: '100%',
              maxWidth: 1200,
              mx: 'auto',
              px: 3,
              py: 6,
            }}
          >
            <Chip
              label={slide.lang}
              size="small"
              sx={{
                bgcolor: 'rgba(255,255,255,0.3)',
                color: 'white',
                mb: 2,
                fontWeight: 600,
              }}
            />
            <Typography
              variant="h3"
              component="h1"
              sx={{
                color: 'white',
                fontWeight: 700,
                mb: 2,
                fontSize: { xs: '1.75rem', md: '2.5rem' },
              }}
            >
              {slide.title.includes('CodeKids') ? (
                <>
                  {slide.title.replace('CodeKids', '')}
                  <Box component="span" sx={{ color: '#90caf9', textShadow: '0 0 20px rgba(255,255,255,0.3)' }}>
                    CodeKids
                  </Box>
                </>
              ) : (
                slide.title
              )}
            </Typography>
            <Typography
              sx={{
                color: 'rgba(255,255,255,0.95)',
                maxWidth: 560,
                mb: 3,
                fontSize: { xs: '0.95rem', md: '1.1rem' },
              }}
            >
              {slide.subtitle}
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={{
                bgcolor: 'primary.main',
                color: 'white',
                borderRadius: 2,
                px: 3,
                py: 1.5,
                fontWeight: 600,
              }}
            >
              Bắt đầu khám phá
            </Button>
          </Box>
        </Box>
      ))}

      {/* Carousel controls */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          zIndex: 2,
        }}
      >
        <Box
          component="button"
          onClick={goPrev}
          aria-label="Slide trước"
          sx={{
            border: 'none',
            background: 'rgba(255,255,255,0.3)',
            color: 'white',
            width: 40,
            height: 40,
            borderRadius: '50%',
            cursor: isAnimating ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s, transform 0.2s',
            '&:hover': isAnimating ? {} : { background: 'rgba(255,255,255,0.5)', transform: 'scale(1.05)' },
          }}
        >
          <KeyboardArrowLeft />
        </Box>
        {slides.map((_, i) => (
          <Box
            key={i}
            role="button"
            aria-label={`Slide ${i + 1}`}
            onClick={() => goTo(i)}
            sx={{
              width: active === i ? 32 : 24,
              height: 4,
              borderRadius: 1,
              bgcolor: active === i ? 'white' : 'rgba(255,255,255,0.4)',
              cursor: isAnimating ? 'default' : 'pointer',
              transition: 'width 0.3s ease, background 0.3s ease',
              '&:hover': isAnimating ? {} : { bgcolor: 'rgba(255,255,255,0.7)' },
            }}
          />
        ))}
        <Box
          component="button"
          onClick={goNext}
          aria-label="Slide sau"
          sx={{
            border: 'none',
            background: 'rgba(255,255,255,0.3)',
            color: 'white',
            width: 40,
            height: 40,
            borderRadius: '50%',
            cursor: isAnimating ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background 0.2s, transform 0.2s',
            '&:hover': isAnimating ? {} : { background: 'rgba(255,255,255,0.5)', transform: 'scale(1.05)' },
          }}
        >
          <KeyboardArrowRight />
        </Box>
      </Box>

      <Box
        sx={{
          position: 'absolute',
          right: 16,
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'rgba(255,255,255,0.8)',
          zIndex: 2,
        }}
      >
        <ExpandMore sx={{ fontSize: 32, animation: 'bounce 2s infinite' }} />
      </Box>
    </Box>
  )
}
