import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  Box,
  Typography,
  Breadcrumbs,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Grid,
  Menu,
  MenuItem,
} from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import ComputerIcon from '@mui/icons-material/Computer'
import ScheduleIcon from '@mui/icons-material/Schedule'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import Footer from '../components/Footer'

const categories = [
  { id: 'all', label: 'Tất cả khóa học' },
  { id: 'vo-long', label: 'Lập trình vỡ lòng' },
  { id: 'cap-1', label: 'Code cho trẻ cấp 1' },
  { id: 'cap-2', label: 'Code cho trẻ cấp 2' },
  { id: 'nang-cao', label: 'Lập trình nâng cao' },
  { id: 'du-an', label: 'Luyện thi & dự án' },
  { id: 'chu-de', label: 'Học theo chủ đề', new: true },
]

const courses = [
  {
    id: 1,
    category: 'vo-long',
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
    category: 'cap-1',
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
    category: 'cap-1',
    title: 'Code cho trẻ cấp 1 - Block',
    tag: 'Học 1-1',
    image: 'https://picsum.photos/seed/codekids-block/600/400',
    sessions: 20,
    format: 'Trực tuyến',
    duration: '10 tuần',
    price: '250.000',
  },
  {
    id: 4,
    category: 'cap-2',
    title: 'Code cho trẻ cấp 2 - Python',
    tag: 'Lớp nhỏ',
    image: 'https://picsum.photos/seed/codekids-python/600/400',
    sessions: 24,
    format: 'Trực tuyến',
    duration: '12 tuần',
    price: '280.000',
  },
  {
    id: 5,
    category: 'cap-2',
    title: 'Code cho trẻ cấp 2 - Web cơ bản',
    tag: 'Học 1-1',
    image: 'https://picsum.photos/seed/codekids-web/600/400',
    sessions: 20,
    format: 'Trực tuyến',
    duration: '10 tuần',
    price: '260.000',
  },
  {
    id: 6,
    category: 'nang-cao',
    title: 'Lập trình game & ứng dụng',
    tag: 'Lớp nhỏ',
    image: 'https://picsum.photos/seed/codekids-game/600/400',
    sessions: 30,
    format: 'Trực tuyến / Offline',
    duration: '15 tuần',
    price: '300.000',
  },
]

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const loai = searchParams.get('loai') || 'all'
  const [filter, setFilter] = useState(loai)
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  useEffect(() => {
    const valid = categories.some((c) => c.id === loai)
    setFilter(valid ? loai : 'all')
  }, [loai])

  const filteredCourses =
    filter === 'all' ? courses : courses.filter((c) => c.category === filter)

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)
  const handleFilter = (id) => {
    setFilter(id)
    setAnchorEl(null)
    setSearchParams(id === 'all' ? {} : { loai: id })
  }

  return (
    <>
      <Box id="dang-ky-hoc-thu" sx={{ bgcolor: '#fff', minHeight: '100vh', pb: 6 }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2, pt: 3 }}>
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            sx={{ mb: 1 }}
          >
            <Typography
              component={Link}
              to="/"
              color="inherit"
              sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
            >
              Trang chủ
            </Typography>
            <Typography color="text.primary" fontWeight={500}>
              Danh sách khóa học
            </Typography>
          </Breadcrumbs>

          <Typography
            variant="h4"
            component="h1"
            sx={{
              textAlign: 'center',
              fontWeight: 700,
              color: 'primary.dark',
              mb: 1,
            }}
          >
            Danh sách khóa học
          </Typography>
          <Typography
            variant="body1"
            sx={{
              textAlign: 'center',
              color: 'grey.600',
              mb: 4,
            }}
          >
            Tất cả khóa học <Box component="span" sx={{ fontWeight: 600, color: 'primary.main' }}>dạy bằng tiếng Anh</Box>
            {' và '}
            <Box component="span" sx={{ fontWeight: 600, color: 'primary.main' }}>rèn luyện kỹ năng mềm</Box>
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
            <Button
              id="courses-menu"
              aria-controls={open ? 'courses-menu-list' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleMenuOpen}
              endIcon={<KeyboardArrowDownIcon />}
              sx={{
                textTransform: 'none',
                color: 'grey.800',
                border: '1px solid',
                borderColor: 'grey.300',
                borderRadius: 2,
                px: 3,
                py: 1.25,
              }}
            >
              {categories.find((c) => c.id === filter)?.label ?? 'Tất cả khóa học'}
            </Button>
            <Menu
              id="courses-menu-list"
              anchorEl={anchorEl}
              open={open}
              onClose={handleMenuClose}
              MenuListProps={{ 'aria-labelledby': 'courses-menu' }}
              PaperProps={{ sx: { minWidth: 220, borderRadius: 2, mt: 1.5 } }}
            >
              {categories.map((cat) => (
                <MenuItem
                  key={cat.id}
                  onClick={() => handleFilter(cat.id)}
                  selected={filter === cat.id}
                  sx={{
                    bgcolor: filter === cat.id ? 'action.selected' : 'transparent',
                    py: 1.5,
                  }}
                >
                  {cat.label}
                  {cat.new && (
                    <Chip
                      label="NEW"
                      size="small"
                      sx={{
                        ml: 1,
                        height: 20,
                        fontSize: '0.7rem',
                        bgcolor: 'secondary.main',
                        color: 'grey.900',
                      }}
                    />
                  )}
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Grid container spacing={3}>
            {filteredCourses.map((course) => (
              <Grid item xs={12} sm={6} md={4} key={course.id}>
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
                        variant="contained"
                        sx={{
                          minWidth: 44,
                          height: 44,
                          borderRadius: '50%',
                          p: 0,
                        }}
                        aria-label="Xem chi tiết"
                      >
                        <NavigateNextIcon />
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
      <Footer />
    </>
  )
}
