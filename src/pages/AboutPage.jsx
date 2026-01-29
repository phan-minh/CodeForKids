import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  FormControlLabel,
  Checkbox,
} from '@mui/material'
import EventAvailableIcon from '@mui/icons-material/EventAvailable'
import SendIcon from '@mui/icons-material/Send'
import SchoolIcon from '@mui/icons-material/School'
import PsychologyIcon from '@mui/icons-material/Psychology'
import GroupsIcon from '@mui/icons-material/Groups'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import TrendingUpIcon from '@mui/icons-material/TrendingUp'
import AssessmentIcon from '@mui/icons-material/Assessment'
import Footer from '../components/Footer'

const whyCards = [
  { icon: <SchoolIcon sx={{ fontSize: 48, color: 'primary.main' }} />, title: 'Hình thức học linh hoạt', desc: 'Tại CodeKids, học viên có thể lựa chọn hình thức học cho riêng mình. Khóa học đa dạng: học 1-1, học theo nhóm, học trực tuyến hoặc tại lớp.' },
  { icon: <PsychologyIcon sx={{ fontSize: 48, color: 'primary.main' }} />, title: 'Chương trình học phù hợp', desc: 'Lộ trình và phương pháp tại CodeKids đáp ứng nhu cầu từng học viên, dạy bằng tiếng Anh và rèn kỹ năng mềm, phù hợp mọi độ tuổi.' },
  { icon: <GroupsIcon sx={{ fontSize: 48, color: 'primary.main' }} />, title: 'Áp dụng kiến thức trực tiếp', desc: 'Tại CodeKids, sau mỗi bài học đều có bài tập và dự án nhỏ để đánh giá mức độ hiểu bài và vận dụng kiến thức vào tình huống thực tế.' },
  { icon: <MenuBookIcon sx={{ fontSize: 48, color: 'primary.main' }} />, title: 'Tài liệu học tập đa dạng', desc: 'Khóa học tại CodeKids có tài liệu đa dạng giúp học viên tiếp cận kiến thức từ nhiều góc độ, nâng cao hiệu quả học tập.' },
  { icon: <TrendingUpIcon sx={{ fontSize: 48, color: 'primary.main' }} />, title: 'Theo dõi tiến độ chặt chẽ', desc: 'Tại CodeKids, học viên được theo dõi tiến độ chặt chẽ nhằm đảm bảo đạt mục tiêu học tập một cách hiệu quả và kịp thời.' },
  { icon: <AssessmentIcon sx={{ fontSize: 48, color: 'primary.main' }} />, title: 'Chương trình chuẩn quốc tế', desc: 'Khóa học tại CodeKids theo chuẩn giáo dục STEM và lập trình cho trẻ, phù hợp mục tiêu học thuật và ứng dụng thực tế.' },
]

export default function AboutPage() {
  const [openConsult, setOpenConsult] = useState(false)
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', message: '', consent: false })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }
  const handleSubmitConsult = (e) => {
    e.preventDefault()
    console.log('Gửi yêu cầu tư vấn:', form)
    setOpenConsult(false)
    setForm({ fullName: '', email: '', phone: '', message: '', consent: false })
  }

  return (
    <>
      <Box sx={{ bgcolor: '#fff', minHeight: '100vh', pb: 0 }}>
        {/* Hero - Về CodeKids */}
        <Box sx={{ py: 6, px: 2 }}>
          <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
            <Card elevation={3} sx={{ borderRadius: 4, overflow: 'hidden', position: 'relative', minHeight: 320, background: 'linear-gradient(135deg, #e3f2fd 0%, #e8eaf6 50%, #ede7f6 100%)', border: '1px solid rgba(255,255,255,0.8)' }}>
              <Box sx={{ position: 'absolute', inset: 0, background: 'url(https://picsum.photos/seed/about-hero/1920/600) center/cover', opacity: 0.15 }} />
              <CardContent sx={{ position: 'relative', zIndex: 1, p: 4, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', justifyContent: 'space-between', gap: 3, minHeight: 320 }}>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'inline-block', bgcolor: 'primary.main', color: 'white', px: 2, py: 0.5, borderRadius: 2, fontWeight: 600, fontSize: '0.75rem', letterSpacing: 1, mb: 2 }}>KHÓA HỌC LẬP TRÌNH</Box>
                  <Typography variant="h4" sx={{ fontWeight: 700, color: 'grey.900', mb: 1 }}>
                    Học lập trình trực tuyến cùng <Box component="span" sx={{ color: 'primary.main' }}>CodeKids</Box>
                  </Typography>
                  <Typography sx={{ color: 'grey.700', mb: 2, maxWidth: 480 }}>
                    Tự tin tư duy lập trình sau 6 tháng với lộ trình cá nhân hóa từ CodeKids — dạy bằng tiếng Anh, rèn kỹ năng mềm, không lo mất gốc!
                  </Typography>
                  <Button variant="contained" startIcon={<EventAvailableIcon />} onClick={() => setOpenConsult(true)} sx={{ borderRadius: 2, fontWeight: 600 }}>Đặt lịch tư vấn</Button>
                </Box>
                <Box sx={{ width: { xs: '100%', md: 280 }, height: 200, borderRadius: 2, overflow: 'hidden', bgcolor: 'grey.200', flexShrink: 0 }}>
                  <img src="https://picsum.photos/seed/codekids-about/400/300" alt="Học lập trình" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
              </CardContent>
            </Card>

            <Grid container spacing={2} sx={{ mt: 3 }} justifyContent="center">
              <Grid item xs={4}><Box sx={{ textAlign: 'center', p: 2 }}><Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>2024</Typography><Typography variant="body2" color="grey.600">năm thành lập</Typography></Box></Grid>
              <Grid item xs={4}><Box sx={{ textAlign: 'center', p: 2 }}><Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>100+</Typography><Typography variant="body2" color="grey.600">học viên đã hoàn thành khóa học</Typography></Box></Grid>
              <Grid item xs={4}><Box sx={{ textAlign: 'center', p: 2 }}><Typography variant="h4" sx={{ fontWeight: 700, color: 'primary.main' }}>95%</Typography><Typography variant="body2" color="grey.600">học viên cải thiện tư duy trong 2 tháng</Typography></Box></Grid>
            </Grid>
          </Box>
        </Box>

        {/* Khám phá cấp độ */}
        <Box sx={{ py: 6, px: 2 }}>
          <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
            <Box sx={{ display: 'inline-block', bgcolor: 'secondary.main', color: 'grey.900', px: 2, py: 0.5, borderRadius: 2, fontWeight: 700, fontSize: '0.75rem', letterSpacing: 1, mb: 2 }}>HỒ SƠ HỌC VIÊN</Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'grey.900', mb: 1 }}>Khám phá các cấp độ lập trình của chúng tôi</Typography>
            <Typography sx={{ color: 'grey.600', mb: 2 }}>Nâng cao khả năng tư duy lập trình để học tập, sáng tạo hoặc thi đấu. Bạn chưa rõ trình độ của con?</Typography>
            <Button variant="contained" component={Link} to="/#dang-ky-hoc-thu" sx={{ borderRadius: 2, fontWeight: 600 }}>Kiểm tra trình độ</Button>
          </Box>
        </Box>

        {/* Tại sao CodeKids phù hợp với bạn */}
        <Box sx={{ py: 8, px: 2, bgcolor: '#f0f2f5' }}>
          <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box sx={{ display: 'inline-block', bgcolor: 'secondary.main', color: 'grey.900', px: 2, py: 0.5, borderRadius: 2, fontWeight: 700, fontSize: '0.75rem', letterSpacing: 1, mb: 2 }}>NHỮNG GÌ CHÚNG TÔI MANG LẠI</Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'grey.900', mb: 1 }}>
                Tại sao <Box component="span" sx={{ color: 'primary.main', borderBottom: '2px solid', borderColor: 'primary.main' }}>CodeKids</Box> phù hợp với bạn?
              </Typography>
              <Typography sx={{ color: 'grey.600', maxWidth: 600, mx: 'auto' }}>Các khóa học tại CodeKids được thiết kế phù hợp với nhu cầu và mục tiêu học tập của học viên, giúp phát triển toàn diện tư duy và kỹ năng mềm.</Typography>
            </Box>
            <Grid container spacing={3}>
              {whyCards.map((card, i) => (
                <Grid item xs={12} md={6} lg={4} key={i}>
                  <Card elevation={0} sx={{ borderRadius: 2, height: '100%', border: '1px solid', borderColor: 'grey.200', bgcolor: 'white' }}>
                    <CardContent sx={{ p: 3 }}><Box sx={{ mb: 2 }}>{card.icon}</Box><Typography variant="h6" sx={{ fontWeight: 700, color: 'grey.900', mb: 1 }}>{card.title}</Typography><Typography variant="body2" color="grey.600">{card.desc}</Typography></CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>

        {/* Banner CTA */}
        <Box sx={{ py: 8, px: 2, position: 'relative', overflow: 'hidden' }}>
          <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: '40%', bgcolor: '#e3f2fd', borderRadius: '0 0 50% 50%' }} />
          <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', bgcolor: '#e8eaf6', borderRadius: '50% 50% 0 0' }} />
          <Box sx={{ maxWidth: 700, mx: 'auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: 'grey.900', mb: 1 }}>Tư vấn và xây dựng lộ trình học <Box component="span" sx={{ bgcolor: 'secondary.main', color: 'grey.900', px: 1, borderRadius: 1 }}>cá nhân hóa</Box></Typography>
            <Typography sx={{ color: 'grey.600', mb: 3 }}>Thông tin khóa học phù hợp - Học phí rõ ràng</Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button variant="contained" component={Link} to="/#dang-ky-hoc-thu" sx={{ borderRadius: 2, fontWeight: 600, bgcolor: '#5c6bc0', '&:hover': { bgcolor: '#3949ab' } }}>Đăng ký học thử</Button>
              <Button variant="outlined" startIcon={<EventAvailableIcon />} onClick={() => setOpenConsult(true)} sx={{ borderRadius: 2, fontWeight: 600, borderColor: 'primary.main', color: 'primary.main' }}>Đặt lịch tư vấn</Button>
            </Box>
          </Box>
        </Box>
      </Box>

      <Footer />

      <Dialog open={openConsult} onClose={() => setOpenConsult(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
        <DialogTitle sx={{ pb: 0 }}><Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>Đăng Ký Tư Vấn</Typography></DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: 'grey.600', mb: 2 }}>Các chuyên viên từ CodeKids sẽ liên hệ và hỗ trợ bạn tận tình nhé.</Typography>
          <Box component="form" onSubmit={handleSubmitConsult}>
            <TextField fullWidth name="fullName" label="Họ và tên" value={form.fullName} onChange={handleChange} required margin="normal" variant="outlined" />
            <Box sx={{ display: 'flex', gap: 2, mt: 2 }}><TextField fullWidth name="email" type="email" label="Email" value={form.email} onChange={handleChange} required variant="outlined" /><TextField fullWidth name="phone" label="Số điện thoại" value={form.phone} onChange={handleChange} required variant="outlined" /></Box>
            <TextField fullWidth name="message" label="Lời nhắn đến CodeKids (tùy chọn)" value={form.message} onChange={handleChange} multiline rows={3} margin="normal" variant="outlined" />
            <FormControlLabel control={<Checkbox name="consent" checked={form.consent} onChange={handleChange} required color="primary" />} label={<Typography variant="body2" color="grey.700">Bạn cho phép CodeKids liên hệ tư vấn qua nhiều kênh: gọi, nhắn, email để hỗ trợ bạn chọn khóa học lập trình.</Typography>} sx={{ mt: 2, alignItems: 'flex-start' }} />
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}><Button variant="outlined" color="inherit" onClick={() => setOpenConsult(false)} sx={{ borderRadius: 2 }}>Hủy</Button><Button type="submit" variant="contained" startIcon={<SendIcon />} sx={{ borderRadius: 2 }}>Gửi yêu cầu</Button></Box>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}
