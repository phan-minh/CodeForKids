import { Link } from 'react-router-dom'
import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Grid,
} from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import ComputerIcon from '@mui/icons-material/Computer'
import ScheduleIcon from '@mui/icons-material/Schedule'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'

const featuredCourses = [
  {
    id: 1,
    title: 'Lập trình vỡ lòng',
    tag: 'Học 1-1',
    image: 'https://picsum.photos/seed/codekids-vo-long/600/400',
    sessions: 12,
    format: 'Trực tuyến',
    duration: '6 tuần',
    price: '180.000',
  },
  {
    id: 2,
    title: 'Code cho trẻ cấp 1 - Scratch',
    tag: 'Lớp nhỏ',
    image: 'https://picsum.photos/seed/codekids-scratch/600/400',
    sessions: 24,
    format: 'Trực tuyến',
    duration: '12 tuần',
    price: '220.000',
  },
  {
    id: 3,
    title: 'Code cho trẻ cấp 1 - Block',
    tag: 'Học 1-1',
    image: 'https://picsum.photos/seed/codekids-block/600/400',
    sessions: 20,
    format: 'Trực tuyến',
    duration: '10 tuần',
    price: '250.000',
  },
]

export default function FeaturedCourses() {
  return (
    <Box id="khoa-hoc" sx={{ py: 8, px: 2, bgcolor: '#fff' }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Typography
          variant="h4"
          component="h2"
          sx={{
            textAlign: 'center',
            fontWeight: 700,
            color: 'primary.dark',
            mb: 4,
          }}
        >
          Khóa học nổi bật
        </Typography>

        <Grid container spacing={3}>
          {featuredCourses.map((course) => (
            <Grid item xs={12} md={4} key={course.id}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'grey.200',
                  overflow: 'hidden',
                }}
              >
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={course.image}
                    alt={course.title}
                    sx={{ objectFit: 'cover' }}
                  />
                  <Chip
                    label={course.tag}
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      bgcolor: 'grey.800',
                      color: 'white',
                      fontWeight: 500,
                      fontSize: '0.75rem',
                    }}
                  />
                </Box>
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: 'primary.dark',
                      mb: 1.5,
                      fontSize: '1.05rem',
                    }}
                  >
                    {course.title}
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mb: 1.5 }}>
                    <Typography variant="body2" color="grey.600" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <MenuBookIcon sx={{ fontSize: 16, color: 'grey.500' }} />
                      {course.sessions} buổi học
                    </Typography>
                    <Typography variant="body2" color="grey.600" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <ComputerIcon sx={{ fontSize: 16, color: 'grey.500' }} />
                      {course.format}
                    </Typography>
                    <Typography variant="body2" color="grey.600" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <ScheduleIcon sx={{ fontSize: 16, color: 'grey.500' }} />
                      {course.duration}
                    </Typography>
                  </Box>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: 'grey.900', mb: 1.5 }}>
                    {course.price} VND / Buổi
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 'auto' }}>
                    <Button
                      component={Link}
                      to="/#dang-ky-hoc-thu"
                      variant="contained"
                      endIcon={<NavigateNextIcon />}
                      sx={{
                        borderRadius: 2,
                        minWidth: 44,
                        height: 44,
                        px: 1.5,
                        '& .MuiButton-endIcon': { ml: 0.5 },
                      }}
                      aria-label="Đăng ký học thử"
                    >
                      Đăng ký học thử
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button
            component={Link}
            to="/cac-khoa-hoc"
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            Xem tất cả khóa học
          </Button>
        </Box>
      </Box>
    </Box>
  )
}
