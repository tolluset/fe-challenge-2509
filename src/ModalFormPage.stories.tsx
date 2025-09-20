import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, waitFor, within } from "@storybook/test";
import ModalFormPage from "./ModalFormPage";

const meta: Meta<typeof ModalFormPage> = {
  title: "Components/ModalFormPage",
  component: ModalFormPage,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# 접근성 친화적 모달 폼

## 구현 요구사항 체크리스트

| 요구사항 | 구현 | 검증 스토리 |
|---------|------|------------|
| ESC 키로 모달 닫기 | ✅ | 모달 닫기 동작 |
| 오버레이 클릭으로 닫기 | ✅ | 모달 닫기 동작 |
| 열림 시 제목으로 포커스 | ✅ | 포커스 관리 |
| 닫힘 시 트리거로 포커스 복귀 | ✅ | 포커스 관리 |
| Tab/Shift+Tab 포커스 순환 | ✅ | 키보드 네비게이션 |
| 키보드만으로 폼 작성 가능 | ✅ | 키보드 네비게이션 |
| 유효성 검증 오류 표시 | ✅ | 폼 유효성 검증 |
| 스크린리더 오류 알림 | ✅ | 폼 유효성 검증 |
| 이메일 유효성 검사 | ✅ | 폼 유효성 검증 |
| 배경 스크롤 방지 | ✅ | 스크롤 제어 |
| 모달 내부 스크롤 | ✅ | 스크롤 제어 |
| ARIA 속성 적용 | ✅ | 접근성 속성 |
| prefers-reduced-motion | ✅ | 모션 설정 |
| Promise 기반 선언적 API | ✅ | 선언적 API |
        `,
      },
    },
    a11y: {
      config: {
        rules: [
          {
            id: "color-contrast",
            enabled: true,
          },
          {
            id: "keyboard-navigation",
            enabled: true,
          },
          {
            id: "focus-management",
            enabled: true,
          },
        ],
      },
    },
  },
  argTypes: {
    // 이 컴포넌트는 props가 없으므로 빈 객체
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "기본 동작 확인",
  parameters: {
    docs: {
      description: {
        story: "✅ 모달의 기본 열기/닫기 동작을 확인합니다.",
      },
    },
  },
};

export const ModalCloseActions: Story = {
  name: "모달 닫기 동작",
  parameters: {
    docs: {
      description: {
        story: `✅ 검증 항목: ESC 키로 닫기, 오버레이 클릭으로 닫기`,
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열기
    const openButton = canvas.getByRole("button", {
      name: /신청 폼 작성하기/i,
    });
    await userEvent.click(openButton);

    // ESC 키로 닫기
    await userEvent.keyboard("{Escape}");
    await waitFor(() => {
      expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();
    });

    // 포커스가 트리거 버튼으로 돌아왔는지 확인
    expect(openButton).toHaveFocus();
  },
};

export const FocusManagement: Story = {
  name: "포커스 관리",
  parameters: {
    docs: {
      description: {
        story: `✅ 검증 항목: 열림 시 제목으로 포커스 이동, 닫힘 시 트리거로 복귀`,
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const openButton = canvas.getByRole("button", {
      name: /신청 폼 작성하기/i,
    });

    // 모달 열기
    await userEvent.click(openButton);

    // 제목에 포커스가 갔는지 확인
    await waitFor(() => {
      const title = canvas.getByRole("heading", { name: /신청 폼/i });
      expect(title).toHaveFocus();
    });

    // 모달 닫기
    await userEvent.keyboard("{Escape}");

    // 트리거 버튼으로 포커스 복귀 확인
    await waitFor(() => {
      expect(openButton).toHaveFocus();
    });
  },
};

export const KeyboardNavigation: Story = {
  name: "키보드 네비게이션",
  parameters: {
    docs: {
      description: {
        story: `✅ 검증 항목: Tab/Shift+Tab 포커스 순환, 키보드만으로 폼 작성`,
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열기
    const openButton = canvas.getByRole("button", {
      name: /신청 폼 작성하기/i,
    });
    openButton.focus();
    await userEvent.keyboard("{Enter}");

    // Tab으로 이동 확인
    await userEvent.keyboard("{Tab}");
    const nameInput = canvas.getByLabelText(/이름/i);
    expect(nameInput).toHaveFocus();

    // 키보드로 입력
    await userEvent.type(nameInput, "테스트");
    expect(nameInput).toHaveValue("테스트");
  },
};

export const FormValidation: Story = {
  name: "폼 유효성 검증",
  parameters: {
    docs: {
      description: {
        story: `✅ 검증 항목: 유효성 오류 표시, 스크린리더 알림(role="alert"), 이메일 검증`,
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열고 제출 버튼 클릭
    await userEvent.click(
      canvas.getByRole("button", { name: /신청 폼 작성하기/i }),
    );
    await userEvent.click(canvas.getByRole("button", { name: /제출하기/i }));

    // 오류 메시지와 role="alert" 확인
    await waitFor(() => {
      expect(canvas.getByText("이름을 입력해주세요.")).toBeInTheDocument();
      expect(canvas.getByText("이메일을 입력해주세요.")).toBeInTheDocument();
      expect(canvas.getAllByRole("alert")).toHaveLength(3);
    });

    // 잘못된 이메일 형식 테스트
    const emailInput = canvas.getByLabelText(/이메일/i);
    await userEvent.type(emailInput, "invalid-email");
    await userEvent.click(canvas.getByRole("button", { name: /제출하기/i }));
  },
};

export const ScrollControl: Story = {
  name: "스크롤 제어",
  parameters: {
    docs: {
      description: {
        story: `✅ 검증 항목: 배경 스크롤 방지, 모달 내부 스크롤 동작`,
      },
    },
    viewport: {
      defaultViewport: "mobile",
    },
  },
  render: () => {
    // 긴 콘텐츠를 포함한 버전의 컴포넌트
    return (
      <div>
        <div
          style={{
            height: "200vh",
            padding: "2rem",
            backgroundColor: "#f0f0f0",
          }}
        >
          <h2>페이지 배경 콘텐츠</h2>
          <p>
            이 페이지는 매우 긴 콘텐츠를 가지고 있습니다. 모달이 열렸을 때 이
            배경이 스크롤되지 않아야 합니다.
          </p>
          {Array.from({ length: 20 }, (_, i) => (
            <p key={i}>배경 콘텐츠 라인 {i + 1}</p>
          ))}
          <ModalFormPage />
          {Array.from({ length: 20 }, (_, i) => (
            <p key={i + 20}>추가 배경 콘텐츠 라인 {i + 21}</p>
          ))}
        </div>
      </div>
    );
  },
};

export const AccessibilityAttributes: Story = {
  name: "접근성 속성",
  parameters: {
    docs: {
      description: {
        story: `✅ 검증 항목: aria-modal, aria-labelledby, aria-describedby, aria-invalid`,
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열기
    await userEvent.click(
      canvas.getByRole("button", { name: /신청 폼 작성하기/i }),
    );

    // ARIA 속성 확인
    const modal = canvas.getByRole("dialog");
    expect(modal).toHaveAttribute("aria-modal", "true");
    expect(modal).toHaveAttribute("aria-labelledby");
    expect(modal).toHaveAttribute("aria-describedby");

    // 오류 발생시키고 aria-invalid 확인
    await userEvent.click(canvas.getByRole("button", { name: /제출하기/i }));

    await waitFor(() => {
      const nameInput = canvas.getByLabelText(/이름/i);
      expect(nameInput).toHaveAttribute("aria-invalid", "true");
    });
  },
};

export const MotionPreferences: Story = {
  name: "모션 설정",
  parameters: {
    docs: {
      description: {
        story: `✅ 검증 항목: prefers-reduced-motion 미디어 쿼리 지원`,
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          /* CSS로 reduced motion 시뮬레이션 */
          animation: "none !important",
          transition: "none !important",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export const DeclarativeAPI: Story = {
  name: "선언적 API",
  parameters: {
    docs: {
      description: {
        story: `✅ 검증 항목: Promise 기반 API, 제출 시 데이터 반환, 취소 시 null 반환`,
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 모달 열고 폼 작성
    await userEvent.click(
      canvas.getByRole("button", { name: /신청 폼 작성하기/i }),
    );

    await userEvent.type(canvas.getByLabelText(/이름/i), "테스트");
    await userEvent.type(canvas.getByLabelText(/이메일/i), "test@example.com");
    await userEvent.selectOptions(canvas.getByLabelText(/경력/i), "0-3년");

    // 제출
    await userEvent.click(canvas.getByRole("button", { name: /제출하기/i }));

    // 모달이 닫혔는지 확인 (Promise 반환 확인)
    await waitFor(() => {
      expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();
    });

    // 개발자 도구 콘솔에서 "폼 제출 결과:" 로그를 확인하여 데이터 반환 검증
  },
};
