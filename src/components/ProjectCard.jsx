import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

import Githubbutton from './Githubbutton';
import Livelink from './Livelink';

export default function ProjectCard({
    title,
    image,
    description,
    url,
    giturl,
    techStack
}) {
    return (
        <Card
            sx={{
                maxWidth: 345,
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 15px rgba(0,0,0,0.06)',
                transition: 'all 0.3s ease',

                '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
                },
            }}
        >
            <CardMedia
                component="img"
                image={image}
                alt={title}
                sx={{
                    height: 180,
                    objectFit: 'cover',
                }}
            />

            <CardContent>
                <Typography gutterBottom variant="h5" component="h3"
                    fontWeight={700}>
                    {title}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ lineHeight: 1.7, minHeight: 100 }}
                >
                    {description}
                </Typography>

                <Stack
                    direction="row"
                    spacing={.5}
                    useFlexGap
                    sx={{
                        flexWrap:"wrap",
                        
                        mt: 2 }}
                >
                    {techStack.map((tech) => (
                        <Chip
                            key={tech}
                            label={tech}
                            size="small"
                            variant="outlined"
                        />
                    ))}
                </Stack>
            </CardContent>

            <CardActions sx={{ px: 2, pb: 2, gap: 1 }}>
                <Livelink url={url} />
                <Githubbutton giturl={giturl} />
            </CardActions>
        </Card>
    );
}
