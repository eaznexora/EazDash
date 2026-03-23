import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['ADMIN', 'EMPLOYEE'], default: 'EMPLOYEE' },
  avatar: { type: String }
}, { timestamps: true });

const ProjectSchema = new Schema({
  name: { type: String, required: true },
  client: { type: String, required: true },
  budget: { type: Number, default: 0 },
  deadline: { type: Date },
  status: { type: String, enum: ['Lead', 'Active', 'Completed', 'Paused'], default: 'Lead' }
}, { timestamps: true });

const TaskSchema = new Schema({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  assignedUserId: { type: Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true },
  estHours: { type: Number, default: 0 },
  status: { type: String, enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending' }
}, { timestamps: true });

const TimeLogSchema = new Schema({
  taskId: { type: Schema.Types.ObjectId, ref: 'Task', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  clockIn: { type: Date, required: true },
  clockOut: { type: Date },
  totalHours: { type: Number, default: 0 }
}, { timestamps: true });

const AgencyMetricsSchema = new Schema({
  financial: { type: Object },
  operations: { type: Object },
  sales: { type: Object },
  executive: { type: Object }
}, { timestamps: true });

export const User = mongoose.models.User || mongoose.model('User', UserSchema);
export const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);
export const Task = mongoose.models.Task || mongoose.model('Task', TaskSchema);
export const TimeLog = mongoose.models.TimeLog || mongoose.model('TimeLog', TimeLogSchema);
export const AgencyMetrics = mongoose.models.AgencyMetrics || mongoose.model('AgencyMetrics', AgencyMetricsSchema);
