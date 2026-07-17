import { useState, type FormEvent } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";

const grades = ["초등 4학년", "초등 5학년", "초등 6학년", "중학교 1학년", "중학교 2학년"] as const;
const experiences = ["처음 시작", "블록 코딩 경험", "Python 경험", "C++ 경험", "대회 준비 경험"] as const;
const interests = ["알고리즘 입문", "C++ 구현", "정보올림피아드 대비", "영재학교 · 과학고 정보과학"] as const;

export function ConsultationForm() {
  const [dialogOpen, setDialogOpen] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setDialogOpen(true);
    form.reset();
  }

  return (
    <>
      <Card className="consult-form">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <Label htmlFor="parentName">
              학부모 이름
              <Input id="parentName" name="parentName" required autoComplete="name" placeholder="이름" />
            </Label>
            <Label htmlFor="phone">
              연락처
              <Input id="phone" name="phone" required inputMode="tel" autoComplete="tel" placeholder="010-0000-0000" />
            </Label>
            <Label htmlFor="grade">
              학생 학년
              <Select name="grade" required>
                <SelectTrigger id="grade">
                  <SelectValue placeholder="선택해 주세요" />
                </SelectTrigger>
                <SelectContent>
                  {grades.map((grade) => (
                    <SelectItem key={grade} value={grade}>
                      {grade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Label>
            <Label htmlFor="experience">
              코딩 경험
              <Select name="experience" required>
                <SelectTrigger id="experience">
                  <SelectValue placeholder="선택해 주세요" />
                </SelectTrigger>
                <SelectContent>
                  {experiences.map((experience) => (
                    <SelectItem key={experience} value={experience}>
                      {experience}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Label>
          </div>
          <Label htmlFor="interest">
            관심 과정
            <Select name="interest" required>
              <SelectTrigger id="interest">
                <SelectValue placeholder="선택해 주세요" />
              </SelectTrigger>
              <SelectContent>
                {interests.map((interest) => (
                  <SelectItem key={interest} value={interest}>
                    {interest}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Label>
          <Label htmlFor="availableTime">
            상담 가능 시간
            <Input id="availableTime" name="availableTime" required placeholder="예: 평일 오후 7시 이후" />
          </Label>
          <Label htmlFor="message">
            문의 내용
            <Textarea id="message" name="message" placeholder="현재 학습 상황이나 궁금한 점을 적어주세요." />
          </Label>
          <div className="privacy-check">
            <Checkbox id="privacy" name="privacy" required />
            <Label htmlFor="privacy" className="privacy-label">
              상담 안내를 위한 개인정보 수집 및 이용에 동의합니다.
            </Label>
          </div>
          <Button className="w-full" size="lg" type="submit">
            수업 상담 신청
          </Button>
        </form>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogTitle className="text-2xl font-semibold tracking-[-0.025em] text-[var(--main-text)]">
            상담 신청이 접수되었습니다.
          </DialogTitle>
          <DialogDescription className="mt-3 leading-7 text-[var(--secondary-text)]">
            확인 후 연락드리겠습니다. 현재 화면에서는 실제 전송 전 단계이므로, 연결 방식이 확정되면 분석 도구와 함께
            전송 구조를 붙일 수 있습니다.
          </DialogDescription>
          <Button className="mt-6 w-full" onClick={() => setDialogOpen(false)} type="button">
            확인
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
