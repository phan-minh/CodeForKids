import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  InputAdornment,
} from '@mui/material'
import PersonIcon from '@mui/icons-material/Person'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import SchoolIcon from '@mui/icons-material/School'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import CloudIcon from '@mui/icons-material/Cloud'

export default function RegisterTrialSection() {
  const [form, setForm] = useState({
    parentName: '',
    childName: '',
    email: '',
    phone: '',
  })

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: gửi form đăng ký học thử
    console.log('Đăng ký học thử:', form)
  }

  const location = useLocation()

  // Redirect/scroll tới section đăng ký học thử khi URL là /#dang-ky-hoc-thu (từ header hoặc thẻ khóa học)
  useEffect(() => {
    const scrollToForm = () => {
      if (window.location.hash === '#dang-ky-hoc-thu') {
        const el = document.getElementById('dang-ky-hoc-thu')
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
        }
      }
    }
    scrollToForm()
    window.addEventListener('hashchange', scrollToForm)
    return () => window.removeEventListener('hashchange', scrollToForm)
  }, [location.pathname, location.hash])

  return (
    <Box
      id="dang-ky-hoc-thu"
      sx={{
        py: 8,
        px: 2,
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #e8eaf6 0%, #f5f5f5 100%)',
        backgroundImage: `
          linear-gradient(180deg, #e8eaf6 0%, #f5f5f5 100%),
          linear-gradient(rgba(25,118,210,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(25,118,210,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 24px 24px, 24px 24px',
      }}
    >
      <Box sx={{ maxWidth: 1100, mx: 'auto', position: 'relative', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', gap: 4 }}>
        {/* Left: Illustration area */}
        <Box
          sx={{
            flex: { md: '0 0 380px' },
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              width: 320,
              height: 280,
              borderRadius: '50% 50% 0 0',
              background: 'linear-gradient(135deg, #5c6bc0 0%, #7986cb 50%, #9fa8da 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              boxShadow: '0 8px 32px rgba(92,107,192,0.3)',
            }}
          >
            <SchoolIcon sx={{ fontSize: 120, color: 'rgba(255,255,255,0.9)' }} />
            <Box
              sx={{
                position: 'absolute',
                top: 24,
                right: 24,
                width: 48,
                height: 48,
                borderRadius: 1,
                bgcolor: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography sx={{ color: 'white', fontWeight: 700, fontSize: '1.25rem' }}>⌨</Typography>
            </Box>
            <Box
              sx={{
                position: 'absolute',
                bottom: 40,
                left: 20,
                width: 40,
                height: 40,
                borderRadius: 1,
                bgcolor: 'rgba(255,255,255,0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography sx={{ color: 'white', fontSize: '1rem' }}>⚙</Typography>
            </Box>
          </Box>
        </Box>

        {/* Right: Form card */}
        <Card
          elevation={4}
          sx={{
            flex: 1,
            maxWidth: 520,
            borderRadius: 3,
            overflow: 'visible',
            bgcolor: '#e8e0f0',
            border: '1px solid rgba(126,87,194,0.2)',
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Typography
              variant="h4"
              component="h2"
              sx={{
                fontWeight: 700,
                color: 'grey.900',
                mb: 3,
                fontSize: { xs: '1.35rem', sm: '1.5rem' },
              }}
            >
              Hãy để con bạn trở thành nhà lãnh đạo công nghệ
            </Typography>
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                name="parentName"
                label="Họ tên Ba mẹ"
                value={form.parentName}
                onChange={handleChange}
                variant="standard"
                required
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon sx={{ color: 'grey.600', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                name="childName"
                label="Họ tên Con"
                value={form.childName}
                onChange={handleChange}
                variant="standard"
                required
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon sx={{ color: 'grey.600', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                name="email"
                type="email"
                label="Địa chỉ Email"
                value={form.email}
                onChange={handleChange}
                variant="standard"
                required
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: 'grey.600', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                name="phone"
                label="Số điện thoại"
                value={form.phone}
                onChange={handleChange}
                variant="standard"
                required
                sx={{ mb: 3 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon sx={{ color: 'grey.600', fontSize: 20 }} />
                    </InputAdornment>
                  ),
                }}
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{
                  bgcolor: 'secondary.main',
                  color: 'grey.900',
                  fontWeight: 700,
                  py: 1.5,
                  borderRadius: 2,
                  '&:hover': { bgcolor: 'secondary.dark' },
                }}
              >
                Đăng ký học thử
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Decorative cubes & icons */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 24,
          left: 24,
          width: 56,
          height: 56,
          borderRadius: 1,
          bgcolor: '#7e57c2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(126,87,194,0.4)',
          transform: 'rotate(-8deg)',
        }}
      >
        <AttachMoneyIcon sx={{ color: 'white', fontSize: 28 }} />
      </Box>
      <Box
        sx={{
          position: 'absolute',
          bottom: 32,
          right: 80,
          width: 56,
          height: 56,
          borderRadius: 1,
          bgcolor: 'secondary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(255,193,7,0.4)',
          transform: 'rotate(6deg)',
        }}
      >
        <AccessTimeIcon sx={{ color: 'grey.900', fontSize: 28 }} />
      </Box>
      <Box
        sx={{
          position: 'absolute',
          top: 24,
          right: 24,
          color: 'primary.light',
          opacity: 0.7,
        }}
      >
        <CloudIcon sx={{ fontSize: 40 }} />
      </Box>
    </Box>
  )
}
