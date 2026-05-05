import React, { useState } from "react";
import { formatDate } from "@fullcalendar/core";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import PageHeader from "../../components/ui/pageHeader";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

import { INITIAL_EVENTS, createEventId } from "./event-utils";
import "./index.css";

export default function DemoApp() {
  const [weekendsVisible, setWeekendsVisible] = useState(true);
  const [currentEvents, setCurrentEvents] = useState([]);

  // 🟢 مودالات
  const [openAdd, setOpenAdd] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  // 🟢 بيانات
  const [title, setTitle] = useState("");
  const [selectedInfo, setSelectedInfo] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  function handleWeekendsToggle() {
    setWeekendsVisible(!weekendsVisible);
  }

  // ✅ فتح مودال الإضافة
  function handleDateSelect(selectInfo) {
    setSelectedInfo(selectInfo);
    setOpenAdd(true);
  }

  // ✅ حفظ event
  function handleAddEvent() {
    if (title && selectedInfo) {
      const calendarApi = selectedInfo.view.calendar;

      calendarApi.unselect();

      calendarApi.addEvent({
        id: createEventId(),
        title,
        start: selectedInfo.startStr,
        end: selectedInfo.endStr,
        allDay: selectedInfo.allDay,
      });

      setTitle("");
      setOpenAdd(false);
    }
  }

  // ❌ فتح مودال الحذف
  function handleEventClick(clickInfo) {
    setSelectedEvent(clickInfo.event);
    setOpenDelete(true);
  }

  // ❌ تنفيذ الحذف
  function handleDeleteEvent() {
    if (selectedEvent) {
      selectedEvent.remove();
      setOpenDelete(false);
    }
  }

  function handleEvents(events) {
    setCurrentEvents(events);
  }

  return (
    <div>
      <PageHeader title="Calendar" caption="Manage your calendar and events" />
          <div className="demo-app">
      {/* Sidebar */}
      <Sidebar
        weekendsVisible={weekendsVisible}
        handleWeekendsToggle={handleWeekendsToggle}
        currentEvents={currentEvents}
      />

      {/* Calendar */}
      <div className="demo-app-main">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          initialView="dayGridMonth"
          editable={true}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          weekends={weekendsVisible}
          initialEvents={INITIAL_EVENTS}
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventsSet={handleEvents}
        />
      </div>

      {/* 🟢 Add Modal */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <DialogTitle>Add Event</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Event Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenAdd(false)}>Cancel</Button>
          <Button onClick={handleAddEvent} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* 🔴 Delete Modal */}
      <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
        <DialogTitle>Delete Event</DialogTitle>

        <DialogContent>
          Are you sure you want to delete this event?
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenDelete(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteEvent}
            color="error"
            variant="contained"
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
    </div>
  );
}

/* Sidebar */
function Sidebar({ weekendsVisible, handleWeekendsToggle, currentEvents }) {
  return (
    <div className="demo-app-sidebar">
      <div className="demo-app-sidebar-section">
        <label>
          <input
            type="checkbox"
            checked={weekendsVisible}
            onChange={handleWeekendsToggle}
          />
          toggle weekends
        </label>
      </div>

      <div className="demo-app-sidebar-section">
        <h2>All Events ({currentEvents.length})</h2>
        <ul>
          {currentEvents.map((event) => (
            <SidebarEvent key={event.id} event={event} />
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Sidebar Event */
function SidebarEvent({ event }) {
  return (
    <li>
      <b>
        {formatDate(event.start, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </b>
      <i> {event.title}</i>
    </li>
  );
}