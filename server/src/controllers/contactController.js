import Contact from '../models/Contact.js'

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
const submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    // Get client IP and user agent
    const ipAddress = req.ip || req.connection.remoteAddress || req.socket.remoteAddress || 'unknown'
    const userAgent = req.get('User-Agent') || 'unknown'

    // Create contact document
    const contact = new Contact({
      name,
      email,
      subject: subject || '',
      message,
      ipAddress,
      userAgent
    })

    // Save to database
    const savedContact = await contact.save()

    // Log successful submission (in production, you might want to send email notifications)
    console.log(`📧 New contact form submission from ${name} (${email})`)

    // Return success response
    res.status(201).json({
      success: true,
      message: 'Thank you for your message! I\'ll get back to you soon.',
      data: {
        id: savedContact._id,
        name: savedContact.name,
        email: savedContact.email,
        subject: savedContact.subject,
        createdAt: savedContact.createdAt
      }
    })

  } catch (error) {
    console.error('Contact form submission error:', error)

    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(400).json({
        error: 'Duplicate submission',
        message: 'You have already submitted this form recently. Please try again later.'
      })
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message)
      return res.status(400).json({
        error: 'Validation failed',
        message: errors.join(', ')
      })
    }

    // Handle other errors
    res.status(500).json({
      error: 'Server error',
      message: 'Something went wrong while processing your request. Please try again later.'
    })
  }
}

export default {
  submitContact
}
