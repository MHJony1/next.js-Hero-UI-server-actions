import { addNewTask } from "@/lib/actions";
import { Input, Label, TextField, Select, ListBox, Modal, Button, Form  } from "@heroui/react";

const NewTask = () => {
  return (
    <div className="max-w-2xl mx-auto mt-15">
      <h2 className="text-5xl mb-5">Add a New Task</h2>
      <div className="space-y-2 bg-slate-900 text-transparent rounded-2xl p-7">
        <Form action={addNewTask} className="flex flex-col gap-4">
                          <TextField
                          isRequired
                          className="w-full" name="title" type="text">
                            <Label>Title</Label>
                            <Input placeholder="Enter your task title" />
                          </TextField>
                          <TextField
                           isRequired
                          className="w-full" name="description" type="text">
                            <Label>Description</Label>
                            <Input placeholder="Enter your task description" />
                          </TextField>
        
                          <Select name='priority' className="w-[256px]" placeholder="Select one">
                            <Label>Priority</Label>
                            <Select.Trigger>
                              <Select.Value />
                              <Select.Indicator />
                            </Select.Trigger>
                            <Select.Popover>
                              <ListBox>
                                <ListBox.Item id="low" textValue="low">
                                  Low
                                  <ListBox.ItemIndicator />
                                </ListBox.Item>
                                <ListBox.Item id="medium" textValue="medium">
                                  Medium
                                  <ListBox.ItemIndicator />
                                </ListBox.Item>
                                <ListBox.Item id="high" textValue="high">
                                  High
                                  <ListBox.ItemIndicator />
                                </ListBox.Item>
                              </ListBox>
                            </Select.Popover>
                          </Select>
        
                            <Select name='status' className="w-[256px]" placeholder="Select one">
                            <Label>Status</Label>
                            <Select.Trigger>
                              <Select.Value />
                              <Select.Indicator />
                            </Select.Trigger>
                            <Select.Popover>
                              <ListBox>
                                <ListBox.Item id="pending" textValue="pending">
                                  Pending
                                  <ListBox.ItemIndicator />
                                </ListBox.Item>
                                <ListBox.Item id="progress" textValue="progress">
                                  Progress
                                  <ListBox.ItemIndicator />
                                </ListBox.Item>
                                <ListBox.Item id="completed" textValue="completed">
                                  Completed
                                  <ListBox.ItemIndicator />
                                </ListBox.Item>
                              </ListBox>
                            </Select.Popover>
                          </Select>
                          
                          <TextField
                           isRequired
                          className="w-full" name="assignedTo">
                            <Label>Assigned To</Label>
                            <Input placeholder="Task Assigned To" />
                          </TextField>
                          <Modal.Footer>
                            <Button slot="close" variant="secondary">
                              Cancel
                            </Button>
                            <Button slot="close" type="submit">Submit Task</Button>
                          </Modal.Footer>
                        </Form>
      </div>
    </div>
  );
};

export default NewTask;