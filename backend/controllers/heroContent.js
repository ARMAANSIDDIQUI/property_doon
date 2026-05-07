import HeroContent from '../models/HeroContent.js';

export const getHeroContent = async (req, res) => {
  try {
    let content = await HeroContent.findOne();
    if (!content) {
      // Seed default placeholders
      content = await HeroContent.create({
        images: [
          { imageUrl: '/images/modern_hostel_room.png', title: 'Modern Room', subtitle: '', badgeText: '', isActive: true },
          { imageUrl: '/images/premium_student_villa.png', title: 'Graphic Era Region', subtitle: 'Premium Collection', badgeText: 'Available', isActive: true }
        ]
      });
    }
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateHeroContent = async (req, res) => {
  const { images } = req.body;
  try {
    let content = await HeroContent.findOne();
    if (content) {
      content.images = images || content.images;
      await content.save();
    } else {
      content = await HeroContent.create({ images });
    }
    res.json(content);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
