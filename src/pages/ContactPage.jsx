import { useState } from 'react'
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  TextField,
  FormControlLabel,
  Checkbox,
} from '@mui/material'
import AlternateEmailIcon from '@mui/icons-material/AlternateEmail'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import SendIcon from '@mui/icons-material/Send'
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff'
import Footer from '../components/Footer'

export default function ContactPage() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', message: '', consent: false })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Gửi yêu cầu tư vấn:', form)
    setForm({ fullName: '', email: '', phone: '', message: '', consent: false })
  }

  return (
    <>
      <Box sx={{ bgcolor: '#fff', minHeight: '100vh', pb: 0 }}>
        {/* Hero Liên hệ: nền blur, 3 ô màu, 3 icon, khung chấm, title LIÊN HỆ CHÚNG TÔI */}
        <Box
          sx={{
            position: 'relative',
            minHeight: 420,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'url(https://picsum.photos/seed/contact-hands/1920/800) center/cover',
              filter: 'blur(8px)',
              transform: 'scale(1.05)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              bgcolor: 'rgba(0,0,0,0.35)',
            }}
          />
          {/* 3 ô màu góc trái trên */}
          <Box
            sx={{
              position: 'absolute',
              top: 24,
              left: 24,
              display: 'flex',
              gap: 0.5,
              zIndex: 1,
            }}
          >
            <Box sx={{ width: 32, height: 32, bgcolor: '#ff9800', borderRadius: 0.5 }} />
            <Box sx={{ width: 32, height: 32, bgcolor: '#4caf50', borderRadius: 0.5 }} />
            <Box sx={{ width: 32, height: 32, bgcolor: '#2196f3', borderRadius: 0.5 }} />
          </Box>

          {/* Khung chấm trắng + nội dung giữa */}
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              border: '3px dashed rgba(255,255,255,0.9)',
              borderRadius: 4,
              px: 5,
              py: 4,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
            }}
          >
            {/* 3 icon: @, envelope, phone + gạch màu dưới */}
            <Box sx={{ display: 'flex', gap: 4, alignItems: 'flex-end', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <AlternateEmailIcon sx={{ fontSize: 48, color: 'white' }} />
                <Box sx={{ width: 40, height: 4, bgcolor: '#ff9800', mt: 0.5, borderRadius: 1 }} />
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <EmailIcon sx={{ fontSize: 48, color: 'white' }} />
                <Box sx={{ width: 40, height: 4, bgcolor: '#4caf50', mt: 0.5, borderRadius: 1 }} />
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <PhoneIcon sx={{ fontSize: 48, color: 'white' }} />
                <Box sx={{ width: 40, height: 4, bgcolor: '#ff9800', mt: 0.5, borderRadius: 1 }} />
              </Box>
            </Box>
            <Box
              sx={{
                bgcolor: 'white',
                color: '#e65100',
                px: 3,
                py: 1.5,
                borderRadius: 2,
                fontWeight: 700,
                fontSize: { xs: '1.25rem', sm: '1.5rem' },
                letterSpacing: 1,
              }}
            >
              LIÊN HỆ CHÚNG TÔI
            </Box>
          </Box>
        </Box>

        {/* Section Đăng ký tư vấn: card trắng, form inline, nền xanh nhạt + cloud + paper plane */}
        <Box
          sx={{
            position: 'relative',
            pt: 0,
            pb: 8,
            px: 2,
            mt: -4,
            minHeight: 520,
            background: 'linear-gradient(180deg, #e3f2fd 0%, #e8eaf6 35%, #f3e5f5 100%)',
            overflow: 'hidden',
          }}
        >
          {/* Cloud shapes */}
          <Box
            sx={{
              position: 'absolute',
              top: 40,
              right: '10%',
              width: 180,
              height: 80,
              borderRadius: '50% 50% 45% 45%',
              bgcolor: 'rgba(33, 150, 243, 0.15)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: 120,
              left: '5%',
              width: 140,
              height: 60,
              borderRadius: '50% 50% 50% 50%',
              bgcolor: 'rgba(76, 175, 80, 0.12)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 80,
              right: '15%',
              width: 160,
              height: 70,
              borderRadius: '45% 45% 50% 50%',
              bgcolor: 'rgba(156, 39, 176, 0.1)',
            }}
          />
          {/* Paper plane decoration */}
          <Box
            sx={{
              position: 'absolute',
              left: '8%',
              top: '50%',
              transform: 'translateY(-50%)',
              display: { xs: 'none', md: 'block' },
              opacity: 0.5,
            }}
          >
            <FlightTakeoffIcon sx={{ fontSize: 80, color: 'primary.main', transform: 'rotate(-30deg)' }} />
            <Box
              sx={{
                position: 'absolute',
                left: 20,
                top: 30,
                width: 120,
                height: 2,
                borderTop: '2px dashed',
                borderColor: 'primary.light',
                transform: 'rotate(-20deg)',
              }}
            />
          </Box>

          <Box sx={{ maxWidth: 640, mx: 'auto', position: 'relative', zIndex: 1 }}>
            <Card
              elevation={4}
              sx={{
                borderRadius: 4,
                overflow: 'visible',
                border: '1px solid rgba(255,255,255,0.9)',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.5 }}>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>
                    Đăng ký tư vấn
                  </Typography>
                  <Box component="span" sx={{ color: 'primary.light', fontSize: 28 }}>✦</Box>
                  <Box component="span" sx={{ color: 'primary.light', fontSize: 28 }}>✦</Box>
                </Box>
                <Typography variant="body1" sx={{ color: 'grey.600', mb: 3 }}>
                  Các chuyên viên từ CodeKids sẽ liên hệ và hỗ trợ bạn tận tình nhé.
                </Typography>

                <Box component="form" onSubmit={handleSubmit}>
                  <TextField
                    fullWidth
                    name="fullName"
                    label="Họ và tên"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                    margin="normal"
                    variant="outlined"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                  <Box sx={{ display: 'flex', gap: 2, mt: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                    <TextField
                      fullWidth
                      name="email"
                      type="email"
                      label="Email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                    <TextField
                      fullWidth
                      name="phone"
                      label="Số điện thoại"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      variant="outlined"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                  </Box>
                  <TextField
                    fullWidth
                    name="message"
                    label="Lời nhắn đến CodeKids (tùy chọn)"
                    value={form.message}
                    onChange={handleChange}
                    multiline
                    rows={3}
                    margin="normal"
                    variant="outlined"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                  <FormControlLabel
                    control={
                      <Checkbox name="consent" checked={form.consent} onChange={handleChange} required color="primary" />
                    }
                    label={
                      <Typography variant="body2" color="grey.700">
                        Bạn cho phép CodeKids liên hệ tư vấn qua nhiều kênh: gọi, nhắn, email để hỗ trợ bạn chọn
                        khóa học lập trình.
                      </Typography>
                    }
                    sx={{ mt: 2, alignItems: 'flex-start' }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      endIcon={<SendIcon />}
                      sx={{ borderRadius: 2, fontWeight: 600, px: 3 }}
                    >
                      Gửi yêu cầu
                    </Button>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>

      <Footer />
    </>
  )
}
