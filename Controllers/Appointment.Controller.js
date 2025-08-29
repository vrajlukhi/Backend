const AppointmentModel = require("../Models/Appointment.Schema")
const PatientModel = require("../Models/PatientSchema")
<<<<<<< HEAD
const io=require("socket.io")
=======
>>>>>>> 115ebc427530ca8bf5977bfb43010638184255d3

// AllAppointment
const AllAppointment = async (req, res) => {
  try {
    let data = await AppointmentModel.find({ PatientID: req.body.PatientID }).populate("PatientID DoctorID HospitalID")
    res.json(data)
  } catch (error) {
    res.status(500).json({ msg: error.message })
  }
}

// Create Appointment
const AddAppointment = async (req, res) => {
  try {
    const { DoctorID, appointmentdate, appointmentTime } = req.body;
<<<<<<< HEAD

=======
>>>>>>> 115ebc427530ca8bf5977bfb43010638184255d3
    const patient = await PatientModel.findById(req.body.PatientID);

    // Check if the doctor is available at the requested time
    const conflictingAppointment = await AppointmentModel.findOne({
      DoctorID,
      appointmentdate,
      appointmentTime,
<<<<<<< HEAD
    });

    if (conflictingAppointment) {
      return res
        .status(400)
        .json({ message: "Doctor is not available at this time" });
=======
      status: { $ne: 'cancelled' }, // Don't count cancelled appointments
    });

    if (conflictingAppointment) {
      return res.status(400).json({ message: 'Doctor is not available at this time' });
>>>>>>> 115ebc427530ca8bf5977bfb43010638184255d3
    }

    // If available, create a new appointment
    const newAppointment = new AppointmentModel(req.body);
    await newAppointment.save();
<<<<<<< HEAD

    patient.AppointmentID.push(newAppointment._id);
    await patient.save();


    // const adminNotification = new notificationModel({
    //   AdminID: "adminIdHere", // Replace with actual admin ID
    //   message: `A new appointment has been created by patient ${patient.name}`,
    //   appointmentId: newAppointment._id,
    // });

    const doctorNotification = new notificationModel({
      DoctorID: DoctorID,
      message: `A new appointment has been booked by ${patient.firstname}`,
      AppointmentID: newAppointment._id,
    });

    // await adminNotification.save();
    await doctorNotification.save();

    // io.to("admin_room").emit("new_notification", adminNotification);
    // io.to(`doctor_${DoctorID}`).emit("new_notification", doctorNotification);

    res.status(201).json({
      message: "Appointment booked successfully",
      data: newAppointment,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
=======
    patient.AppointmentID.push(newAppointment._id);
    await patient.save();

    res.status(201).json({ message: 'Appointment booked successfully', data: newAppointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
>>>>>>> 115ebc427530ca8bf5977bfb43010638184255d3

//   UpdateAppointment 
const UpdateAppointment = async (req, res) => {
  try {
    let { id } = req.params
    let data = await AppointmentModel.findByIdAndUpdate(id, req.body, { new: true })
    res.json({ message: "update succesfully", data })

  } catch (error) {
    res.status(500).json({ msg: error.message })
  }

}

//   DeleteAppointment 
const DeleteAppointment = async (req, res) => {
  try {
    let { id } = req.params
    let data = await AppointmentModel.findByIdAndDelete(id)
    res.json({ message: "Delete succesfully", data })

  } catch (error) {
    res.status(500).json({ msg: error.message })
  }

}

// Fetch appointment history for a patient
const getPatientAppointmentHistory = async (req, res) => {
  try {
    const { PatientID } = req.params;

    const appointmentHistory = await AppointmentModel.find({ PatientID })
      .populate('DoctorID', 'DoctorName specialtiyType') // Populates doctor information
      .sort({ appointmentdate: -1 }); // Sort by date (most recent first)

    res.status(200).json({ message: 'Patient appointment history', data: appointmentHistory });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Fetch appointment history for a doctor
const getDoctorAppointmentHistory = async (req, res) => {
  try {
    const { DoctorID } = req.params;

    const appointmentHistory = await AppointmentModel.find({ DoctorID })
      .populate('PatientID', 'firstname lastname') // Populates patient information
      .sort({ appointmentdate: -1 });
    console.log(appointmentHistory);

    res.status(200).json({ message: 'Doctor appointment history', data: appointmentHistory });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = { AllAppointment, AddAppointment, UpdateAppointment, DeleteAppointment, getPatientAppointmentHistory, getDoctorAppointmentHistory }