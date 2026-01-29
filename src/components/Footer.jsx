import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Box,
  Typography,
  Link as MuiLink,
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  FormControlLabel,
  Checkbox,
} from '@mui/material'
import CodeIcon from '@mui/icons-material/Code'
import StarIcon from '@mui/icons-material/Star'
import EmailIcon from '@mui/icons-material/Email'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import PhoneIcon from '@mui/icons-material/Phone'
import EventAvailableIcon from '@mui/icons-material/EventAvailable'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import SendIcon from '@mui/icons-material/Send'

const ADDRESS = 'Tòa S10.02, Vinhomes Grand Park tọa lạc tại 512 Nguyễn Xiển, phường Long Thạnh Mỹ, Quận 9, Thành phố Hồ Chí Minh.'
const PHONE = '+84 942693025'

export default function Footer() {
  const [openConsult, setOpenConsult] = useState(false)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
    consent: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmitConsult = (e) => {
    e.preventDefault()
    // TODO: gửi yêu cầu tư vấn
    console.log('Gửi yêu cầu tư vấn:', form)
    setOpenConsult(false)
    setForm({ fullName: '', email: '', phone: '', message: '', consent: false })
  }

  const handleCloseConsult = () => {
    setOpenConsult(false)
  }

  return (
    <Box component="footer" id="lien-he" sx={{ mt: 'auto' }}>
      {/* Phần 1: Thông tin liên hệ */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #e3f2fd 0%, #e8eaf6 50%, #ede7f6 100%)',
          position: 'relative',
          overflow: 'hidden',
          py: 6,
          px: 2,
        }}
      >
        <Box sx={{ position: 'absolute', top: 40, left: '10%', width: 120, height: 120, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.5)' }} />
        <Box sx={{ position: 'absolute', top: 80, right: '15%', width: 80, height: 80, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.4)' }} />
        <Box sx={{ position: 'absolute', bottom: 60, left: '20%', width: 60, height: 60, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.35)' }} />

        <Box sx={{ maxWidth: 1000, mx: 'auto', position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box sx={{ display: 'inline-block', bgcolor: 'secondary.main', color: 'grey.900', px: 2.5, py: 0.75, borderRadius: 3, fontWeight: 700, fontSize: '0.75rem', letterSpacing: 1, mb: 2 }}>
              THÔNG TIN LIÊN HỆ
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'grey.900', mb: 1 }}>
              Liên hệ với chúng tôi
            </Typography>
            <Typography variant="body1" sx={{ color: 'grey.600', maxWidth: 480, mx: 'auto' }}>
              Các chuyên viên từ CodeKids sẽ liên hệ và hỗ trợ bạn tận tình nhé.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-start' }, textAlign: { xs: 'center', md: 'left' } }}>
                <EmailIcon sx={{ color: 'primary.main', fontSize: 40, mb: 1 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'grey.900', mb: 0.5 }}>Email chăm sóc khách hàng</Typography>
                <Typography variant="body2" sx={{ color: 'grey.600', mb: 1 }}>Nếu bạn cần thêm thông tin hoặc hỗ trợ, vui lòng gửi email đến</Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: 'grey.900' }}>contact@codekids.vn</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-start' }, textAlign: { xs: 'center', md: 'left' } }}>
                <LocationOnIcon sx={{ color: 'primary.main', fontSize: 40, mb: 1 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'grey.900', mb: 0.5 }}>Liên hệ công tác</Typography>
                <Typography variant="body2" sx={{ color: 'grey.600', mb: 1 }}>Đặt lịch hẹn trước để được phục vụ tốt hơn</Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: 'grey.900', fontSize: '0.95rem' }}>{ADDRESS}</Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-start' }, textAlign: { xs: 'center', md: 'left' } }}>
                <PhoneIcon sx={{ color: 'primary.main', fontSize: 40, mb: 1 }} />
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'grey.900', mb: 0.5 }}>Liên hệ trực tiếp qua điện thoại</Typography>
                <Typography variant="body2" sx={{ color: 'grey.600', mb: 1 }}>Chúng tôi sẵn sàng hỗ trợ trong giờ làm việc</Typography>
                <Typography variant="body1" sx={{ fontWeight: 600, color: 'grey.900' }}>{PHONE}</Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* Phần 2: Footer chính */}
      <Box sx={{ bgcolor: '#5c6bc0', color: 'white', py: 4, px: 2 }}>
        <Box sx={{ maxWidth: 1000, mx: 'auto', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'center', md: 'flex-start' }, gap: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-start' }, gap: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CodeIcon sx={{ color: 'white', fontSize: 32 }} />
              <Typography variant="h6" sx={{ color: 'white', fontWeight: 700, display: 'flex', alignItems: 'center' }}>
                CodeKids
                <StarIcon sx={{ color: 'secondary.main', fontSize: 18, ml: 0.25 }} />
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'rgba(255,255,255,0.9)' }}>
              <EmailIcon sx={{ fontSize: 18 }} />
              <Typography variant="body2">contact@codekids.vn</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'rgba(255,255,255,0.9)' }}>
              <PhoneIcon sx={{ fontSize: 18 }} />
              <Typography variant="body2">{PHONE}</Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-start' }, mt: 0.5 }}>
              <MuiLink component={Link} to="/#ve-chung-toi" color="inherit" underline="hover" variant="body2" sx={{ color: 'rgba(255,255,255,0.95)' }}>Về CodeKids</MuiLink>
              <MuiLink href="#lien-he" color="inherit" underline="hover" variant="body2" sx={{ color: 'rgba(255,255,255,0.95)' }}>Liên hệ</MuiLink>
              <MuiLink href="#" color="inherit" underline="hover" variant="body2" sx={{ color: 'rgba(255,255,255,0.95)' }}>Câu hỏi thường gặp</MuiLink>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-end' }, gap: 2 }}>
            <Button
              variant="contained"
              startIcon={<EventAvailableIcon />}
              onClick={() => setOpenConsult(true)}
              sx={{ bgcolor: 'primary.dark', color: 'white', fontWeight: 600, borderRadius: 2, px: 3, py: 1.25, '&:hover': { bgcolor: 'primary.main' } }}
            >
              Đặt lịch tư vấn
            </Button>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, bgcolor: 'rgba(255,255,255,0.95)', color: 'primary.main', px: 2, py: 1, borderRadius: 2, border: '1px solid', borderColor: 'primary.main' }}>
              <CheckCircleIcon sx={{ fontSize: 22 }} />
              <Typography variant="caption" sx={{ fontWeight: 600, color: 'grey.900', fontSize: '0.7rem', letterSpacing: 0.3 }}>ĐÃ THÔNG BÁO BỘ CÔNG THƯƠNG</Typography>
            </Box>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.75)' }}>© 2024 CodeKids. All rights reserved.</Typography>
          </Box>
        </Box>
      </Box>

      {/* Modal Đăng Ký Tư Vấn - mở khi click Đặt lịch tư vấn */}
      <Dialog open={openConsult} onClose={handleCloseConsult} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ pb: 0 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
            Đăng Ký Tư Vấn
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: 'grey.600', mb: 2 }}>
            Các chuyên viên từ CodeKids sẽ liên hệ và hỗ trợ bạn tận tình nhé.
          </Typography>
          <Box component="form" onSubmit={handleSubmitConsult}>
            <TextField
              fullWidth
              name="fullName"
              label="Họ và tên"
              value={form.fullName}
              onChange={handleChange}
              required
              margin="normal"
              variant="outlined"
            />
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
              <TextField
                fullWidth
                name="email"
                type="email"
                label="Email"
                value={form.email}
                onChange={handleChange}
                required
                variant="outlined"
              />
              <TextField
                fullWidth
                name="phone"
                label="Số điện thoại"
                value={form.phone}
                onChange={handleChange}
                required
                variant="outlined"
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
            />
            <FormControlLabel
              control={<Checkbox name="consent" checked={form.consent} onChange={handleChange} required color="primary" />}
              label={
                <Typography variant="body2" color="grey.700">
                  Bạn cho phép CodeKids liên hệ tư vấn qua nhiều kênh: gọi, nhắn, email để hỗ trợ bạn chọn khóa học lập trình.
                </Typography>
              }
              sx={{ mt: 2, alignItems: 'flex-start' }}
            />
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}>
              <Button variant="outlined" color="inherit" onClick={handleCloseConsult} sx={{ borderRadius: 2 }}>
                Hủy
              </Button>
              <Button type="submit" variant="contained" startIcon={<SendIcon />} sx={{ borderRadius: 2 }}>
                Gửi yêu cầu
              </Button>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  )
}
